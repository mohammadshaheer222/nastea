const express = require('express');
const orderController = require('../controllers/order.controller');
const { protect, optionalAuth, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createOrderSchema, updateOrderStatusSchema } = require('../validators/commerce.validator');

const router = express.Router();

router.post('/', optionalAuth, validate(createOrderSchema), orderController.createOrder);
router.get('/my', protect, orderController.getMyOrders);
router.get('/track/:orderNumber', optionalAuth, orderController.trackOrder);

router.get('/', protect, requireAdmin, orderController.listAllOrders);
router.get('/:id', protect, orderController.getOrderById);
router.patch(
  '/:id/status',
  protect,
  requireAdmin,
  validate(updateOrderStatusSchema),
  orderController.updateOrderStatus
);

module.exports = router;
