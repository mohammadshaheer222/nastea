const express = require('express');
const productController = require('../controllers/product.controller');
const { protect, optionalAuth, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { productSchema } = require('../validators/catalog.validator');

const router = express.Router();

router.get('/', optionalAuth, productController.listProducts);
router.get('/:slug', optionalAuth, productController.getProductBySlug);

router.post('/', protect, requireAdmin, validate(productSchema), productController.createProduct);
router.put('/:id', protect, requireAdmin, validate(productSchema), productController.updateProduct);
router.patch('/:id/status', protect, requireAdmin, productController.updateProductStatus);
router.delete('/:id', protect, requireAdmin, productController.deleteProduct);

module.exports = router;
