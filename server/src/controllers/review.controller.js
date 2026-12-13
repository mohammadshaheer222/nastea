const Review = require('../models/Review');
const Product = require('../models/Product');
const Order = require('../models/Order');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

async function recalculateProductRating(productId) {
  const stats = await Review.aggregate([
    { $match: { product: productId, isApproved: true } },
    {
      $group: {
        _id: '$product',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  const average = stats.length > 0 ? Math.round(stats[0].avgRating * 10) / 10 : 5;
  const count = stats.length > 0 ? stats[0].count : 0;

  await Product.findByIdAndUpdate(productId, {
    'rating.average': average,
    'rating.count': count,
  });
}

const listProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({
    product: req.params.productId,
    isApproved: true,
  })
    .sort({ createdAt: -1 })
    .lean();

  res.json({
    success: true,
    reviews,
  });
});

const createReview = asyncHandler(async (req, res) => {
  const { productId, authorName, rating, title, comment } = req.body;

  const product = await Product.findById(productId);
  if (!product) {
    throw new ApiError(404, 'Product not found.');
  }

  let isVerifiedPurchase = false;
  if (req.user) {
    const purchased = await Order.exists({
      user: req.user._id,
      'items.product': product._id,
      orderStatus: { $ne: 'Cancelled' },
    });
    isVerifiedPurchase = Boolean(purchased);
  }

  const review = await Review.create({
    product: product._id,
    user: req.user ? req.user._id : null,
    authorName: req.user ? req.user.name : authorName,
    rating,
    title,
    comment,
    isVerifiedPurchase,
    isApproved: true,
  });

  await recalculateProductRating(product._id);

  res.status(201).json({
    success: true,
    message: 'Thank you for your review!',
    review,
  });
});

const listAllReviews = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const filter = {};
  if (status === 'approved') filter.isApproved = true;
  if (status === 'pending') filter.isApproved = false;

  const reviews = await Review.find(filter)
    .populate('product', 'name slug')
    .sort({ createdAt: -1 })
    .lean();

  res.json({
    success: true,
    reviews,
  });
});

const moderateReview = asyncHandler(async (req, res) => {
  const { isApproved } = req.body;
  const review = await Review.findByIdAndUpdate(
    req.params.id,
    { isApproved: Boolean(isApproved) },
    { new: true }
  );

  if (!review) {
    throw new ApiError(404, 'Review not found.');
  }

  await recalculateProductRating(review.product);

  res.json({
    success: true,
    message: isApproved ? 'Review approved.' : 'Review hidden.',
    review,
  });
});

const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findByIdAndDelete(req.params.id);
  if (!review) {
    throw new ApiError(404, 'Review not found.');
  }

  await recalculateProductRating(review.product);

  res.json({
    success: true,
    message: 'Review deleted.',
  });
});

module.exports = {
  listProductReviews,
  createReview,
  listAllReviews,
  moderateReview,
  deleteReview,
};
