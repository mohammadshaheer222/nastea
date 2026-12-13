const Message = require('../models/Message');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const ApiError = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');

const submitContactMessage = asyncHandler(async (req, res) => {
  const msg = await Message.create(req.body);
  res.status(201).json({
    success: true,
    message: 'Thank you for reaching out. Our tea concierge will reply soon.',
    data: msg,
  });
});

const subscribeNewsletter = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const existing = await NewsletterSubscriber.findOne({ email });
  if (existing) {
    if (!existing.isActive) {
      existing.isActive = true;
      await existing.save();
    }
    return res.json({
      success: true,
      message: 'You are subscribed to Nastea harvest updates.',
    });
  }

  await NewsletterSubscriber.create({ email });
  return res.status(201).json({
    success: true,
    message: 'Welcome to the Nastea club! Your welcome code awaits.',
  });
});

const listMessages = asyncHandler(async (req, res) => {
  const { status, search } = req.query;
  const filter = {};
  if (status && status !== 'All') {
    filter.status = status;
  }
  if (search) {
    const regex = new RegExp(search.trim(), 'i');
    filter.$or = [{ name: regex }, { email: regex }, { subject: regex }];
  }

  const messages = await Message.find(filter).sort({ createdAt: -1 }).lean();
  res.json({ success: true, messages });
});

const updateMessageStatus = asyncHandler(async (req, res) => {
  const { status, adminNote } = req.body;
  const updates = {};
  if (status) updates.status = status;
  if (adminNote !== undefined) updates.adminNote = adminNote;

  const msg = await Message.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!msg) {
    throw new ApiError(404, 'Message not found.');
  }

  res.json({
    success: true,
    message: 'Message updated.',
    data: msg,
  });
});

const deleteMessage = asyncHandler(async (req, res) => {
  const msg = await Message.findByIdAndDelete(req.params.id);
  if (!msg) {
    throw new ApiError(404, 'Message not found.');
  }
  res.json({ success: true, message: 'Message deleted.' });
});

module.exports = {
  submitContactMessage,
  subscribeNewsletter,
  listMessages,
  updateMessageStatus,
  deleteMessage,
};
