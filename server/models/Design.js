const mongoose = require('mongoose');

const designSchema = new mongoose.Schema({
  title: { type: String, required: true },
  title_bn: String,
  description: String,
  description_bn: String,
  category: { type: String, enum: ['blouse', 'kurti', 'bridal', 'alteration', 'lehenga'], required: true },
  images: [{ url: String, publicId: String }],
  neckPattern: String,
  sleeveType: String,
  priceRange: { min: Number, max: Number },
  tags: [String],
  seoText: String,
  seoText_bn: String,
  hashtags: [String],
  instagramCaption: String,
  isTrending: { type: Boolean, default: false },
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  favoritesCount: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Design', designSchema);
