const mongoose = require('mongoose');
const chatHistorySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  sessionId: String,
  messages: [{ role: { type: String, enum: ['user', 'assistant'] }, content: String, timestamp: { type: Date, default: Date.now } }],
  language: { type: String, default: 'en' },
}, { timestamps: true });
module.exports = mongoose.model('ChatHistory', chatHistorySchema);
