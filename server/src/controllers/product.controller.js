const Product = require('../models/Product');
const Category = require('../models/Category');
const Review = require('../models/Review');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const listProducts = asyncHandler(async (req, res) => {
  const {
    category,
    search,
    flavor,
    featured,
    minPrice,
    maxPrice,
    sort = 'newest',
    status,
    page = '1',
    limit = '12',
  } = req.query;

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
  const skip = (pageNum - 1) * limitNum;

  const filter = {};

  // Non-admins can only view published products
  const isAdmin = req.user && req.user.role === 'admin';
  if (isAdmin && status) {
    filter.status = status;
  } else if (!isAdmin) {
    filter.status = 'published';
  }

  if (featured === 'true') {
    filter.isFeatured = true;
  }

  if (category) {
    const catDoc = await Category.findOne({
      $or: [{ slug: category }, ...(category.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: category }] : [])],
    });
    if (catDoc) {
      filter.category = catDoc._id;
    } else {
      return res.json({
        success: true,
        products: [],
        pagination: { page: pageNum, limit: limitNum, total: 0, pages: 0 },
      });
    }
  }

  if (flavor) {
    filter.flavorNotes = { $regex: new RegExp(flavor, 'i') };
  }

  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [
      { name: regex },
      { tagline: regex },
      { shortDescription: regex },
      { flavorNotes: regex },
    ];
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    const priceQuery = {};
    if (minPrice !== undefined && minPrice !== '') priceQuery.$gte = Number(minPrice);
    if (maxPrice !== undefined && maxPrice !== '') priceQuery.$lte = Number(maxPrice);
    if (Object.keys(priceQuery).length > 0) {
      filter['variants.price'] = priceQuery;
    }
  }

  let sortStage = { createdAt: -1 };
  if (sort === 'price-asc') sortStage = { 'variants.0.price': 1 };
  else if (sort === 'price-desc') sortStage = { 'variants.0.price': -1 };
  else if (sort === 'rating') sortStage = { 'rating.average': -1, 'rating.count': -1 };
  else if (sort === 'name') sortStage = { name: 1 };

  const [products, total] = await Promise.all([
    Product.find(filter)
      .populate('category', 'name slug')
      .sort(sortStage)
      .skip(skip)
      .limit(limitNum)
      .lean(),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    products,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum),
    },
  });
});

const getProductBySlug = asyncHandler(async (req, res) => {
  const { slug } = req.params;
  const isAdmin = req.user && req.user.role === 'admin';

  const query = {
    $or: [{ slug }, ...(slug.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: slug }] : [])],
    ...(!isAdmin ? { status: 'published' } : {}),
  };

  const product = await Product.findOne(query).populate('category', 'name slug').lean();
  if (!product) {
    throw new ApiError(404, 'Tea blend not found.');
  }

  const [reviews, relatedProducts] = await Promise.all([
    Review.find({ product: product._id, isApproved: true })
      .sort({ createdAt: -1 })
      .limit(20)
      .lean(),
    Product.find({
      _id: { $ne: product._id },
      status: 'published',
    })
      .populate('category', 'name slug')
      .sort({ isFeatured: -1, createdAt: -1 })
      .limit(4)
      .lean(),
  ]);

  res.json({
    success: true,
    product,
    reviews,
    relatedProducts,
  });
});

const createProduct = asyncHandler(async (req, res) => {
  const categoryExists = await Category.findById(req.body.category);
  if (!categoryExists) {
    throw new ApiError(400, 'Selected category does not exist.');
  }

  const product = await Product.create(req.body);
  const populated = await product.populate('category', 'name slug');

  res.status(201).json({
    success: true,
    message: 'Product created successfully.',
    product: populated,
  });
});

const updateProduct = asyncHandler(async (req, res) => {
  if (req.body.category) {
    const categoryExists = await Category.findById(req.body.category);
    if (!categoryExists) {
      throw new ApiError(400, 'Selected category does not exist.');
    }
  }

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  }).populate('category', 'name slug');

  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }

  res.json({
    success: true,
    message: 'Product updated successfully.',
    product,
  });
});

const updateProductStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['published', 'draft'].includes(status)) {
    throw new ApiError(400, 'Status must be published or draft.');
  }

  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  ).populate('category', 'name slug');

  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }

  res.json({
    success: true,
    message: `Product marked as ${status}.`,
    product,
  });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }

  await Review.deleteMany({ product: product._id });

  res.json({
    success: true,
    message: 'Product deleted successfully.',
  });
});

module.exports = {
  listProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  updateProductStatus,
  deleteProduct,
};
