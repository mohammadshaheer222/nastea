const express = require('express');
const cmsController = require('../controllers/cms.controller');
const { protect, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', cmsController.getCmsContent);
router.put('/', protect, requireAdmin, cmsController.updateCmsContent);
router.post('/reset', protect, requireAdmin, cmsController.resetCmsContent);

module.exports = router;
