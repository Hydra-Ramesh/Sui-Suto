const mongoose = require('mongoose');
const inventorySchema = new mongoose.Schema({
  fabricName: { type: String, required: true },
  fabricType: String,
  color: String,
  quantity: { type: Number, default: 0 },
  unit: { type: String, default: 'meters' },
  pricePerUnit: Number,
  supplier: { name: String, contact: String },
  images: [{ url: String, publicId: String }],
  isAvailable: { type: Boolean, default: true },
}, { timestamps: true });
module.exports = mongoose.model('Inventory', inventorySchema);
