const mongoose = require('mongoose');
const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['order_update', 'payment', 'consultation', 'reminder', 'general'], required: true },
  title: String,
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false },
  emailSent: { type: Boolean, default: false },
  whatsappSent: { type: Boolean, default: false },
  metadata: mongoose.Schema.Types.Mixed,
}, { timestamps: true });
module.exports = mongoose.model('Notification', notificationSchema);
