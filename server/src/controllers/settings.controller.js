const SiteSettings = require('../models/SiteSettings');
const asyncHandler = require('../utils/asyncHandler');

async function getOrCreateSettings() {
  let settings = await SiteSettings.findOne({ key: 'default' });
  if (!settings) {
    settings = await SiteSettings.create({ key: 'default' });
  }
  return settings;
}

const getSettings = asyncHandler(async (_req, res) => {
  const settings = await getOrCreateSettings();
  res.json({
    success: true,
    settings,
  });
});

const updateSettings = asyncHandler(async (req, res) => {
  const settings = await SiteSettings.findOneAndUpdate(
    { key: 'default' },
    { $set: req.body },
    { new: true, upsert: true, runValidators: true }
  );

  res.json({
    success: true,
    message: 'Site settings saved.',
    settings,
  });
});

module.exports = {
  getSettings,
  updateSettings,
};
