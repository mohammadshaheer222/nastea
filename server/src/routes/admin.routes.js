const express = require('express');
const adminController = require('../controllers/admin.controller');
const { protect, requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.use(protect, requireAdmin);

router.get('/dashboard', adminController.getDashboardStats);
router.get('/customers', adminController.listCustomers);
router.post('/uploads', upload.array('images', 8), adminController.uploadImages);
router.delete('/uploads', adminController.removeUploadedImage);

module.exports = router;
