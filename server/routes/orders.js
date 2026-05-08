const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const { sendOrderUpdateEmail } = require('../services/emailService');
const { sendOrderStatusWhatsApp } = require('../services/whatsappService');
const { notifyOrderUpdate } = require('../services/notificationService');

router.post('/', protect, async (req, res) => {
  try {
    const order = await Order.create({ ...req.body, user: req.user._id });
    res.status(201).json({ order });
  } catch (err) { res.status(500).json({ message: 'Failed to create order' }); }
});

router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).populate('designs');
    res.json({ orders });
  } catch (err) { res.status(500).json({ message: 'Failed to fetch orders' }); }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('designs consultation measurements');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ order });
  } catch (err) { res.status(500).json({ message: 'Failed to fetch order' }); }
});

router.patch('/:id/status', protect, authorize('admin', 'tailor_team'), async (req, res) => {
  try {
    const { status, note } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = status;
    order.statusHistory.push({ status, note });
    await order.save();

    // Send notifications
    const user = await User.findById(order.user);
    if (user) {
      const statusLabels = {
        consultation_booked: 'Consultation Booked', payment_pending: 'Payment Pending',
        pickup_scheduled: 'Pickup Scheduled', stitching_in_progress: 'Stitching in Progress',
        quality_check: 'Quality Check', delivery_dispatched: 'Delivery Dispatched', delivered: 'Delivered',
      };
      const label = statusLabels[status] || status;
      sendOrderUpdateEmail(user, order, label).catch(() => {});
      sendOrderStatusWhatsApp(user.mobile, order._id.toString().slice(-6).toUpperCase(), label).catch(() => {});
      notifyOrderUpdate(user._id, order._id, status, note).catch(() => {});
    }

    res.json({ order });
  } catch (err) { res.status(500).json({ message: 'Failed to update order' }); }
});

module.exports = router;
