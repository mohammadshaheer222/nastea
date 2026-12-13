const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');
const Message = require('../models/Message');
const Review = require('../models/Review');
const SiteSettings = require('../models/SiteSettings');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { uploadBufferToCloudinary, deleteFromCloudinary } = require('../config/cloudinary');

const getDashboardStats = asyncHandler(async (_req, res) => {
  const settings = await SiteSettings.findOne({ key: 'default' }).lean();
  const lowStockThreshold = settings?.shippingConfig?.lowStockThreshold ?? 15;

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [
    revenueAgg,
    totalOrders,
    totalCustomers,
    unreadMessages,
    pendingReviews,
    ordersByStatus,
    dailySales,
    recentOrders,
    lowStockProducts,
  ] = await Promise.all([
    Order.aggregate([
      { $match: { orderStatus: { $ne: 'Cancelled' } } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$total' },
          avgOrderValue: { $avg: '$total' },
        },
      },
    ]),
    Order.countDocuments(),
    User.countDocuments({ role: 'customer' }),
    Message.countDocuments({ status: 'Unread' }),
    Review.countDocuments({ isApproved: false }),
    Order.aggregate([{ $group: { _id: '$orderStatus', count: { $sum: 1 } } }]),
    Order.aggregate([
      {
        $match: {
          createdAt: { $gte: thirtyDaysAgo },
          orderStatus: { $ne: 'Cancelled' },
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$total' },
          orders: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
    Order.find().sort({ createdAt: -1 }).limit(8).lean(),
    Product.find({ 'variants.stock': { $lte: lowStockThreshold } })
      .select('name slug variants images')
      .lean(),
  ]);

  const lowStockAlerts = [];
  for (const prod of lowStockProducts) {
    for (const variant of prod.variants) {
      if (variant.stock <= lowStockThreshold) {
        lowStockAlerts.push({
          productId: prod._id,
          name: prod.name,
          slug: prod.slug,
          image: prod.images?.[0]?.url || '',
          weight: variant.weight,
          stock: variant.stock,
        });
      }
    }
  }

  res.json({
    success: true,
    stats: {
      totalSales: Math.round((revenueAgg[0]?.totalRevenue || 0) * 100) / 100,
      avgOrderValue: Math.round((revenueAgg[0]?.avgOrderValue || 0) * 100) / 100,
      totalOrders,
      totalCustomers,
      unreadMessages,
      pendingReviews,
      lowStockCount: lowStockAlerts.length,
    },
    ordersByStatus: ordersByStatus.map((row) => ({ status: row._id, count: row.count })),
    salesChart: dailySales.map((row) => ({
      date: row._id,
      revenue: Math.round(row.revenue * 100) / 100,
      orders: row.orders,
    })),
    recentOrders,
    lowStockAlerts,
  });
});

const listCustomers = asyncHandler(async (req, res) => {
  const { search, page = '1', limit = '15' } = req.query;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 15));
  const skip = (pageNum - 1) * limitNum;

  const filter = { role: 'customer' };
  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ name: regex }, { email: regex }, { phone: regex }];
  }

  const [customers, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
    User.countDocuments(filter),
  ]);

  const customerIds = customers.map((c) => c._id);
  const orderStats = await Order.aggregate([
    { $match: { user: { $in: customerIds }, orderStatus: { $ne: 'Cancelled' } } },
    {
      $group: {
        _id: '$user',
        orderCount: { $sum: 1 },
        totalSpent: { $sum: '$total' },
      },
    },
  ]);

  const statsMap = new Map(orderStats.map((s) => [String(s._id), s]));

  const enriched = customers.map((c) => {
    const stats = statsMap.get(String(c._id));
    return {
      ...c,
      orderCount: stats?.orderCount || 0,
      totalSpent: Math.round((stats?.totalSpent || 0) * 100) / 100,
    };
  });

  res.json({
    success: true,
    customers: enriched,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum),
    },
  });
});

const uploadImages = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    throw new ApiError(400, 'Please select at least one image to upload.');
  }

  const folder = req.body.folder || 'nastea/products';
  const uploaded = await Promise.all(
    req.files.map((file) => uploadBufferToCloudinary(file.buffer, folder))
  );

  res.status(201).json({
    success: true,
    message: `${uploaded.length} image(s) uploaded successfully.`,
    images: uploaded,
  });
});

const removeUploadedImage = asyncHandler(async (req, res) => {
  const { publicId } = req.body;
  if (!publicId) {
    throw new ApiError(400, 'publicId is required.');
  }
  await deleteFromCloudinary(publicId);
  res.json({ success: true, message: 'Image removed from Cloudinary.' });
});

module.exports = {
  getDashboardStats,
  listCustomers,
  uploadImages,
  removeUploadedImage,
};
