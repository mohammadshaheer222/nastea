const ApiError = require('./ApiError');

/**
 * Validates a Coupon document against an order subtotal and returns the computed discount.
 */
function calculateCouponDiscount(coupon, subtotal) {
  if (!coupon || !coupon.isActive) {
    throw new ApiError(400, 'This coupon code is invalid or inactive.');
  }
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) {
    throw new ApiError(400, 'This coupon code has expired.');
  }
  if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
    throw new ApiError(400, 'This coupon has reached its usage limit.');
  }
  if (subtotal < coupon.minOrderAmount) {
    throw new ApiError(
      400,
      `Minimum order amount of ₹${coupon.minOrderAmount} is required for this coupon.`
    );
  }

  let discount = 0;
  if (coupon.discountType === 'percentage') {
    discount = (subtotal * coupon.discountValue) / 100;
    if (coupon.maxDiscountAmount !== null && coupon.maxDiscountAmount > 0) {
      discount = Math.min(discount, coupon.maxDiscountAmount);
    }
  } else {
    discount = coupon.discountValue;
  }

  return Math.min(Math.round(discount * 100) / 100, subtotal);
}

module.exports = { calculateCouponDiscount };
