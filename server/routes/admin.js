const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const User = require('../models/User');
const Consultation = require('../models/Consultation');
const Payment = require('../models/Payment');
const Design = require('../models/Design');
const Inventory = require('../models/Inventory');
const { protect, authorize } = require('../middleware/auth');

// All admin routes require admin role
router.use(protect, authorize('admin'));

// GET /api/admin/stats — Dashboard analytics
router.get('/stats', async (req, res) => {
  try {
    const now = new Date();
    const thirtyDaysAgo = new Date(now - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now - 7 * 24 * 60 * 60 * 1000);

    const [
      totalUsers,
      newUsersThisMonth,
      totalOrders,
      ordersThisMonth,
      totalRevenue,
      revenueThisMonth,
      pendingOrders,
      inProgressOrders,
      totalConsultations,
      upcomingConsultations,
      inventoryCount,
      lowStockCount,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Order.countDocuments(),
      Order.countDocuments({ createdAt: { $gte: thirtyDaysAgo } }),
      Payment.aggregate([{ $match: { status: 'paid' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
      Payment.aggregate([{ $match: { status: 'paid', createdAt: { $gte: thirtyDaysAgo } } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
      Order.countDocuments({ status: { $in: ['consultation_booked', 'payment_pending'] } }),
      Order.countDocuments({ status: 'stitching_in_progress' }),
      Consultation.countDocuments(),
      Consultation.countDocuments({ date: { $gte: now }, status: { $in: ['pending', 'confirmed'] } }),
      Inventory.countDocuments(),
      Inventory.countDocuments({ quantity: { $lte: 5 } }),
    ]);

    // Orders by status
    const ordersByStatus = await Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // Revenue last 7 days
    const revenueByDay = await Payment.aggregate([
      { $match: { status: 'paid', createdAt: { $gte: sevenDaysAgo } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, total: { $sum: '$amount' } } },
      { $sort: { _id: 1 } },
    ]);

    // Top services
    const topServices = await Order.aggregate([
      { $group: { _id: '$serviceType', count: { $sum: 1 }, revenue: { $sum: '$totalAmount' } } },
      { $sort: { count: -1 } },
      { $limit: 5 },
    ]);

    res.json({
      stats: {
        totalUsers,
        newUsersThisMonth,
        totalOrders,
        ordersThisMonth,
        totalRevenue: totalRevenue[0]?.total || 0,
        revenueThisMonth: revenueThisMonth[0]?.total || 0,
        pendingOrders,
        inProgressOrders,
        totalConsultations,
        upcomingConsultations,
        inventoryCount,
        lowStockCount,
      },
      charts: { ordersByStatus, revenueByDay, topServices },
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
});

// GET /api/admin/orders — All orders with filters
router.get('/orders', async (req, res) => {
  try {
    const { status, page = 1, limit = 20, search } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('user', 'name email mobile');
    const total = await Order.countDocuments(filter);
    res.json({ orders, total, page: Number(page), totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
});

// PATCH /api/admin/orders/:id — Update order (status, assign tailor, notes)
router.patch('/orders/:id', async (req, res) => {
  try {
    const { status, assignedTailor, adminNotes } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (status) {
      order.status = status;
      order.statusHistory.push({ status, note: adminNotes || `Status changed to ${status}` });
    }
    if (assignedTailor) order.assignedTailor = assignedTailor;
    if (adminNotes) order.adminNotes = adminNotes;
    await order.save();

    // Send notifications
    const { sendOrderUpdateEmail } = require('../services/emailService');
    const { sendOrderStatusWhatsApp } = require('../services/whatsappService');
    const { notifyOrderUpdate } = require('../services/notificationService');
    const user = await User.findById(order.user);
    if (user && status) {
      const labels = {
        consultation_booked: 'Consultation Booked', payment_pending: 'Payment Pending',
        pickup_scheduled: 'Pickup Scheduled', stitching_in_progress: 'Stitching in Progress',
        quality_check: 'Quality Check', delivery_dispatched: 'Delivery Dispatched', delivered: 'Delivered',
      };
      const label = labels[status] || status;
      sendOrderUpdateEmail(user, order, label).catch(() => {});
      sendOrderStatusWhatsApp(user.mobile, order._id.toString().slice(-6).toUpperCase(), label).catch(() => {});
      notifyOrderUpdate(user._id, order._id, status, adminNotes).catch(() => {});
    }

    res.json({ order });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update order' });
  }
});

// GET /api/admin/consultations — All consultations
router.get('/consultations', async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;
    const consultations = await Consultation.find(filter)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('user', 'name email mobile');
    const total = await Consultation.countDocuments(filter);
    res.json({ consultations, total, page: Number(page), totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch consultations' });
  }
});

// PATCH /api/admin/consultations/:id — Update consultation status
router.patch('/consultations/:id', async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id, { status, adminNotes }, { new: true }
    );
    res.json({ consultation });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update consultation' });
  }
});

// GET /api/admin/users — All users
router.get('/users', async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const users = await User.find()
      .select('-password -resetPasswordToken -resetPasswordExpiry')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments();
    res.json({ users, total, page: Number(page), totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users' });
  }
});

// ─── Inventory CRUD ──────────────────────────────────────
router.get('/inventory', async (req, res) => {
  try {
    const { category, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (category) filter.category = category;
    const items = await Inventory.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(Number(limit));
    const total = await Inventory.countDocuments(filter);
    res.json({ items, total, page: Number(page), totalPages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch inventory' });
  }
});

router.post('/inventory', async (req, res) => {
  try {
    const item = await Inventory.create(req.body);
    res.status(201).json({ item });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create item' });
  }
});

router.patch('/inventory/:id', async (req, res) => {
  try {
    const item = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ item });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update item' });
  }
});

router.delete('/inventory/:id', async (req, res) => {
  try {
    await Inventory.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete item' });
  }
});

module.exports = router;
