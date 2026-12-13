const express = require('express');

const authRoutes = require('./auth.routes');
const productRoutes = require('./product.routes');
const categoryRoutes = require('./category.routes');
const orderRoutes = require('./order.routes');
const reviewRoutes = require('./review.routes');
const couponRoutes = require('./coupon.routes');
const messageRoutes = require('./message.routes');
const settingsRoutes = require('./settings.routes');
const adminRoutes = require('./admin.routes');
const cmsRoutes = require('./cms.routes');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    service: 'nastea-api',
    timestamp: new Date().toISOString(),
  });
});

router.use('/auth', authRoutes);
router.use('/products', productRoutes);
router.use('/categories', categoryRoutes);
router.use('/orders', orderRoutes);
router.use('/reviews', reviewRoutes);
router.use('/coupons', couponRoutes);
router.use('/messages', messageRoutes);
router.use('/settings', settingsRoutes);
router.use('/admin', adminRoutes);
router.use('/cms', cmsRoutes);

module.exports = router;
