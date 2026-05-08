const express = require('express');
const router = express.Router();
const Consultation = require('../models/Consultation');
const { protect } = require('../middleware/auth');
const { sendBookingConfirmationEmail } = require('../services/emailService');
const { notifyBooking } = require('../services/notificationService');

router.post('/', protect, async (req, res) => {
  try {
    const data = { ...req.body, user: req.user._id };
    if (data.isVideoConsultation) {
      const roomName = `suisuto-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      data.meetLink = `https://meet.jit.si/${roomName}`;
    }
    const consultation = await Consultation.create(data);

    // Send confirmation email + in-app notification
    sendBookingConfirmationEmail(req.user, consultation).catch(() => {});
    notifyBooking(req.user._id, consultation.serviceType, consultation.date).catch(() => {});

    res.status(201).json({ consultation });
  } catch (err) { res.status(500).json({ message: 'Failed to book consultation' }); }
});

router.get('/my', protect, async (req, res) => {
  try {
    const consultations = await Consultation.find({ user: req.user._id }).sort({ date: -1 });
    res.json({ consultations });
  } catch (err) { res.status(500).json({ message: 'Failed to fetch consultations' }); }
});

module.exports = router;
