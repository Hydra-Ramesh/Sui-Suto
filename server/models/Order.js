const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  consultation: { type: mongoose.Schema.Types.ObjectId, ref: 'Consultation' },
  designs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Design' }],
  measurements: { type: mongoose.Schema.Types.ObjectId, ref: 'Measurement' },
  deliveryAddress: { label: String, fullName: String, phone: String, addressLine1: String, addressLine2: String, city: String, state: String, pincode: String },
  status: { type: String, enum: ['consultation_booked', 'payment_pending', 'pickup_scheduled', 'stitching_in_progress', 'quality_check', 'delivery_dispatched', 'delivered'], default: 'consultation_booked' },
  assignedTailor: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  totalAmount: { type: Number, default: 0 },
  advancePaid: { type: Number, default: 0 },
  finishedPhotos: [{ url: String, publicId: String }],
  notes: String,
  referenceImages: [{ url: String, publicId: String }],
  serviceType: { type: String, enum: ['blouse', 'kurti', 'bridal', 'alteration', 'lehenga'] },
  pickupRequested: { type: Boolean, default: false },
  pickupDate: Date,
  deliveryDate: Date,
  statusHistory: [{ status: String, date: { type: Date, default: Date.now }, note: String }],
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
