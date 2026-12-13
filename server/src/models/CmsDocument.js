const mongoose = require('mongoose');

const cmsDocumentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'default',
    },
    data: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports =
  mongoose.models.CmsDocument || mongoose.model('CmsDocument', cmsDocumentSchema);
