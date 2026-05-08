const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const { razorpay } = require('../config/razorpay');
const Payment = require('../models/Payment');
const Order = require('../models/Order');
const User = require('../models/User');
const { protect } = require('../middleware/auth');
const { sendPaymentReceiptEmail } = require('../services/emailService');
const logger = require('../utils/logger');

// POST /api/payments/create-order — Create Razorpay order
router.post('/create-order', protect, async (req, res) => {
  try {
    const { orderId, amount, type } = req.body;
    if (!razorpay) {
      return res.status(503).json({ message: 'Payment service not configured. Please set Razorpay keys.' });
    }

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const options = {
      amount: Math.round(amount * 100), // paise
      currency: 'INR',
      receipt: `receipt_${orderId}_${Date.now()}`,
      notes: { orderId, userId: req.user._id.toString(), type },
    };

    const razorpayOrder = await razorpay.orders.create(options);

    const payment = await Payment.create({
      order: orderId,
      user: req.user._id,
      amount,
      type: type || 'full',
      razorpayOrderId: razorpayOrder.id,
      status: 'created',
    });

    res.json({
      razorpayOrderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      paymentId: payment._id,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    logger.error(`Payment create error: ${err.message}`);
    res.status(500).json({ message: 'Failed to create payment order' });
  }
});

// POST /api/payments/verify — Verify Razorpay payment
router.post('/verify', protect, async (req, res) => {
  try {
    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, paymentId } = req.body;

    const body = razorpayOrderId + '|' + razorpayPaymentId;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      return res.status(400).json({ message: 'Payment verification failed' });
    }

    const payment = await Payment.findById(paymentId);
    if (!payment) return res.status(404).json({ message: 'Payment not found' });

    payment.razorpayPaymentId = razorpayPaymentId;
    payment.razorpaySignature = razorpaySignature;
    payment.status = 'paid';
    await payment.save();

    // Update order
    const order = await Order.findById(payment.order);
    if (order && order.status === 'payment_pending') {
      order.status = 'pickup_scheduled';
      order.statusHistory.push({ status: 'pickup_scheduled', note: `Payment of ₹${payment.amount} received` });
      if (payment.type === 'advance') {
        order.advancePaid = payment.amount;
      }
      await order.save();
    }

    // Send receipt email
    const user = await User.findById(req.user._id);
    if (user && order) {
      sendPaymentReceiptEmail(user, payment, order);
    }

    logger.info(`Payment verified: ${razorpayPaymentId}`);
    res.json({ message: 'Payment verified successfully', payment });
  } catch (err) {
    logger.error(`Payment verify error: ${err.message}`);
    res.status(500).json({ message: 'Payment verification failed' });
  }
});

// GET /api/payments/my — User's payment history
router.get('/my', protect, async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('order', 'status serviceType');
    res.json({ payments });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch payments' });
  }
});

module.exports = router;
