const express = require('express');
const settingsController = require('../controllers/settings.controller');
const { protect, requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', settingsController.getSettings);
router.put('/', protect, requireAdmin, settingsController.updateSettings);

module.exports = router;
