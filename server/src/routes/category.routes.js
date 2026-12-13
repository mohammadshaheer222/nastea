const express = require('express');
const categoryController = require('../controllers/category.controller');
const { protect, optionalAuth, requireAdmin } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { categorySchema } = require('../validators/catalog.validator');

const router = express.Router();

router.get('/', optionalAuth, categoryController.listCategories);
router.post('/', protect, requireAdmin, validate(categorySchema), categoryController.createCategory);
router.put('/:id', protect, requireAdmin, validate(categorySchema), categoryController.updateCategory);
router.delete('/:id', protect, requireAdmin, categoryController.deleteCategory);

module.exports = router;
