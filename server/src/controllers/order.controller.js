const Order = require('../models/Order');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const SiteSettings = require('../models/SiteSettings');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const { calculateCouponDiscount } = require('../utils/couponCalculator');

/**
 * Create a new order (supports both guest and authenticated users).
 * Server-side price lookup, stock verification, coupon validation, and shipping calculation.
 */
const createOrder = asyncHandler(async (req, res) => {
  const { items, shippingAddress, paymentMethod, couponCode, notes } = req.body;

  const settings = await SiteSettings.findOne({ key: 'default' }).lean();
  const freeThreshold = settings?.shippingConfig?.freeShippingThreshold ?? 499;
  const flatFee = settings?.shippingConfig?.flatShippingFee ?? 49;

  const preparedItems = [];
  let subtotal = 0;

  // Verify products, variants, and stock from the database
  for (const item of items) {
    const product = await Product.findById(item.productId);
    if (!product || product.status !== 'published') {
      throw new ApiError(400, 'One or more products in your cart are no longer available.');
    }

    const variant =
      (item.variantId && product.variants.id(item.variantId)) ||
      (item.weight && product.variants.find((v) => v.weight === item.weight)) ||
      product.variants[0];

    if (!variant) {
      throw new ApiError(400, `Variant unavailable for ${product.name}.`);
    }

    if (variant.stock < item.quantity) {
      throw new ApiError(
        400,
        `Insufficient stock for ${product.name} (${variant.weight}). Only ${variant.stock} left.`
      );
    }

    const lineTotal = variant.price * item.quantity;
    subtotal += lineTotal;

    preparedItems.push({
      product: product._id,
      name: product.name,
      slug: product.slug,
      image: product.images?.[0]?.url || '',
      variantId: variant._id,
      weight: variant.weight,
      price: variant.price,
      quantity: item.quantity,
      _productDoc: product,
      _variantDoc: variant,
    });
  }

  let discountAmount = 0;
  let appliedCoupon = null;

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
    discountAmount = calculateCouponDiscount(coupon, subtotal);
    appliedCoupon = coupon;
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingFee = discountedSubtotal >= freeThreshold ? 0 : flatFee;
  const total = Math.round((discountedSubtotal + shippingFee) * 100) / 100;

  // Decrement inventory atomically per product document
  for (const line of preparedItems) {
    line._variantDoc.stock -= line.quantity;
    await line._productDoc.save();
  }

  if (appliedCoupon) {
    appliedCoupon.usedCount += 1;
    await appliedCoupon.save();
  }

  const order = await Order.create({
    user: req.user ? req.user._id : null,
    guestEmail: req.user ? '' : shippingAddress.email,
    items: preparedItems.map(({ _productDoc, _variantDoc, ...rest }) => rest),
    shippingAddress,
    paymentMethod,
    paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid',
    orderStatus: 'Pending',
    subtotal,
    discountAmount,
    shippingFee,
    total,
    coupon: appliedCoupon
      ? {
          code: appliedCoupon.code,
          discountType: appliedCoupon.discountType,
          discountValue: appliedCoupon.discountValue,
        }
      : undefined,
    notes,
  });

  res.status(201).json({
    success: true,
    message: 'Order placed successfully!',
    order,
  });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    $or: [{ user: req.user._id }, { guestEmail: req.user.email }],
  })
    .sort({ createdAt: -1 })
    .lean();

  res.json({
    success: true,
    orders,
  });
});

const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).lean();
  if (!order) {
    throw new ApiError(404, 'Order not found.');
  }

  const isOwner = order.user && String(order.user) === String(req.user._id);
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, 'You do not have permission to view this order.');
  }

  res.json({
    success: true,
    order,
  });
});

const trackOrder = asyncHandler(async (req, res) => {
  const { orderNumber } = req.params;
  const { email } = req.query;

  const order = await Order.findOne({ orderNumber }).lean();
  if (!order) {
    throw new ApiError(404, 'Order not found.');
  }

  const isAdmin = req.user && req.user.role === 'admin';
  const isOwner = req.user && order.user && String(order.user) === String(req.user._id);
  const emailMatches =
    email && order.shippingAddress.email.toLowerCase() === String(email).toLowerCase();

  if (!isAdmin && !isOwner && !emailMatches) {
    throw new ApiError(403, 'Please provide the email used for this order to track it.');
  }

  res.json({
    success: true,
    order,
  });
});

const listAllOrders = asyncHandler(async (req, res) => {
  const { status, search, page = '1', limit = '15' } = req.query;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 15));
  const skip = (pageNum - 1) * limitNum;

  const filter = {};
  if (status && status !== 'All') {
    filter.orderStatus = status;
  }
  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [
      { orderNumber: regex },
      { 'shippingAddress.fullName': regex },
      { 'shippingAddress.email': regex },
      { 'shippingAddress.phone': regex },
    ];
  }

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Order.countDocuments(filter),
  ]);

  res.json({
    success: true,
    orders,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum),
    },
  });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderStatus, paymentStatus, note } = req.body;
  const order = await Order.findById(req.params.id);

  if (!order) {
    throw new ApiError(404, 'Order not found.');
  }

  const previousStatus = order.orderStatus;

  if (orderStatus) {
    order.orderStatus = orderStatus;
    order.statusHistory.push({
      status: orderStatus,
      note: note || `Status updated to ${orderStatus}`,
      updatedAt: new Date(),
    });

    // Restore stock if transitioning into Cancelled from a non-cancelled state
    if (orderStatus === 'Cancelled' && previousStatus !== 'Cancelled') {
      for (const item of order.items) {
        const product = await Product.findById(item.product);
        if (product) {
          const variant =
            (item.variantId && product.variants.id(item.variantId)) ||
            product.variants.find((v) => v.weight === item.weight);
          if (variant) {
            variant.stock += item.quantity;
            await product.save();
          }
        }
      }
    }
  }

  if (paymentStatus) {
    order.paymentStatus = paymentStatus;
  }

  await order.save();

  res.json({
    success: true,
    message: 'Order updated successfully.',
    order,
  });
});

module.exports = {
  createOrder,
  getMyOrders,
  getOrderById,
  trackOrder,
  listAllOrders,
  updateOrderStatus,
};
