const mongoose = require('mongoose');

const measurementSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bust: Number,
  waist: Number,
  shoulder: Number,
  blouseLength: Number,
  sleeveLength: Number,
  sleeveType: { type: String, enum: ['short', 'three-quarter', 'full', 'sleeveless', 'puff', 'bell'] },
  neckDepthFront: Number,
  neckDepthBack: Number,
  fittingPreference: { type: String, enum: ['tight', 'regular', 'loose'] },
  notes: String,
  alterationHistory: [{ date: Date, description: String }],
}, { timestamps: true });

module.exports = mongoose.model('Measurement', measurementSchema);
