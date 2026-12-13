const express = require('express');
const couponController = require('../controllers/coupon.controller');
const { protect, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { couponSchema, validateCouponSchema } = require('../validators/commerce.validator');

const router = express.Router();

router.post('/validate', validate(validateCouponSchema), couponController.validateCoupon);

router.get('/', protect, requireAdmin, couponController.listCoupons);
router.post('/', protect, requireAdmin, validate(couponSchema), couponController.createCoupon);
router.put('/:id', protect, requireAdmin, validate(couponSchema), couponController.updateCoupon);
router.delete('/:id', protect, requireAdmin, couponController.deleteCoupon);

module.exports = router;
