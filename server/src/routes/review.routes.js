const express = require('express');
const reviewController = require('../controllers/review.controller');
const { protect, optionalAuth, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { createReviewSchema } = require('../validators/commerce.validator');

const router = express.Router();

router.get('/product/:productId', reviewController.listProductReviews);
router.post('/', optionalAuth, validate(createReviewSchema), reviewController.createReview);

router.get('/', protect, requireAdmin, reviewController.listAllReviews);
router.patch('/:id/moderate', protect, requireAdmin, reviewController.moderateReview);
router.delete('/:id', protect, requireAdmin, reviewController.deleteReview);

module.exports = router;
