const { z } = require('zod');

const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().trim().min(1),
        variantId: z.string().trim().optional(),
        weight: z.string().trim().optional(),
        quantity: z.coerce.number().int().min(1).max(50),
      })
    )
    .min(1, 'Cart cannot be empty'),
  shippingAddress: z.object({
    fullName: z.string().trim().min(2).max(80),
    phone: z.string().trim().min(6).max(20),
    email: z.string().trim().email().toLowerCase(),
    line1: z.string().trim().min(3).max(200),
    line2: z.string().trim().max(200).optional().default(''),
    city: z.string().trim().min(2).max(80),
    state: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(3).max(20),
    country: z.string().trim().min(2).max(80).optional().default('India'),
  }),
  paymentMethod: z.enum(['COD', 'Stripe', 'Razorpay']).default('COD'),
  couponCode: z.string().trim().optional().default(''),
  notes: z.string().trim().max(500).optional().default(''),
});

const updateOrderStatusSchema = z.object({
  orderStatus: z.enum(['Pending', 'Packed', 'Shipped', 'Delivered', 'Cancelled']).optional(),
  paymentStatus: z.enum(['Pending', 'Paid', 'Failed', 'Refunded']).optional(),
  note: z.string().trim().max(300).optional().default(''),
});

const createReviewSchema = z.object({
  productId: z.string().trim().min(1),
  authorName: z.string().trim().min(2).max(80),
  rating: z.coerce.number().int().min(1).max(5),
  title: z.string().trim().max(120).optional().default(''),
  comment: z.string().trim().min(5, 'Review must be at least 5 characters').max(1200),
});

const couponSchema = z.object({
  code: z.string().trim().min(2).max(30).toUpperCase(),
  description: z.string().trim().max(200).optional().default(''),
  discountType: z.enum(['percentage', 'fixed']),
  discountValue: z.coerce.number().min(0.01),
  minOrderAmount: z.coerce.number().min(0).optional().default(0),
  maxDiscountAmount: z.coerce.number().min(0).nullable().optional().default(null),
  usageLimit: z.coerce.number().int().min(1).nullable().optional().default(null),
  expiresAt: z.string().datetime().nullable().optional().default(null),
  isActive: z.boolean().optional().default(true),
});

const validateCouponSchema = z.object({
  code: z.string().trim().min(1, 'Coupon code is required').toUpperCase(),
  subtotal: z.coerce.number().min(0),
});

const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().toLowerCase(),
  phone: z.string().trim().max(20).optional().default(''),
  subject: z.string().trim().min(2).max(160),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(3000),
});

const newsletterSchema = z.object({
  email: z.string().trim().email('Please provide a valid email address').toLowerCase(),
});

module.exports = {
  createOrderSchema,
  updateOrderStatusSchema,
  createReviewSchema,
  couponSchema,
  validateCouponSchema,
  contactMessageSchema,
  newsletterSchema,
};
