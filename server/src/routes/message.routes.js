const express = require('express');
const rateLimit = require('express-rate-limit');
const messageController = require('../controllers/message.controller');
const { protect, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { contactMessageSchema, newsletterSchema } = require('../validators/commerce.validator');

const router = express.Router();

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many submissions. Please wait a few minutes.' },
});

router.post('/', contactLimiter, validate(contactMessageSchema), messageController.submitContactMessage);
router.post('/newsletter', contactLimiter, validate(newsletterSchema), messageController.subscribeNewsletter);

router.get('/', protect, requireAdmin, messageController.listMessages);
router.patch('/:id', protect, requireAdmin, messageController.updateMessageStatus);
router.delete('/:id', protect, requireAdmin, messageController.deleteMessage);

module.exports = router;
