const express = require('express');
const router = express.Router();
const Measurement = require('../models/Measurement');
const { protect } = require('../middleware/auth');

// POST /api/measurements — Save/Update measurements
router.post('/', protect, async (req, res) => {
  try {
    let measurement = await Measurement.findOne({ user: req.user._id });
    if (measurement) {
      Object.assign(measurement, req.body);
      await measurement.save();
    } else {
      measurement = await Measurement.create({ ...req.body, user: req.user._id });
    }
    res.json({ measurement });
  } catch (err) {
    res.status(500).json({ message: 'Failed to save measurements' });
  }
});

// GET /api/measurements/my — Get user measurements
router.get('/my', protect, async (req, res) => {
  try {
    const measurement = await Measurement.findOne({ user: req.user._id });
    res.json({ measurement: measurement || null });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch measurements' });
  }
});

module.exports = router;
