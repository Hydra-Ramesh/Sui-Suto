const mongoose = require('mongoose');

const consultationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  serviceType: { type: String, enum: ['blouse', 'kurti', 'bridal', 'alteration', 'lehenga'], required: true },
  date: { type: Date, required: true },
  timeSlot: String,
  isVideoConsultation: { type: Boolean, default: false },
  meetLink: String, // Jitsi Meet link
  referenceImages: [{ url: String, publicId: String }],
  notes: String,
  status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled', 'rescheduled'], default: 'pending' },
  pickupRequested: { type: Boolean, default: false },
  pickupAddress: { addressLine1: String, city: String, state: String, pincode: String },
}, { timestamps: true });

module.exports = mongoose.model('Consultation', consultationSchema);
