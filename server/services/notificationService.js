const Notification = require('../models/Notification');
const logger = require('../utils/logger');

const createNotification = async ({ user, type, title, message, metadata = {} }) => {
  try {
    const notification = await Notification.create({
      user,
      type,
      title,
      message,
      metadata,
    });
    return notification;
  } catch (err) {
    logger.error(`Notification create error: ${err.message}`);
    return null;
  }
};

const notifyOrderUpdate = (userId, orderId, status, note) => {
  const statusLabels = {
    consultation_booked: 'Consultation Booked', payment_pending: 'Payment Pending',
    pickup_scheduled: 'Pickup Scheduled', stitching_in_progress: 'Stitching in Progress',
    quality_check: 'Quality Check', delivery_dispatched: 'Out for Delivery', delivered: 'Delivered! 🎉',
  };
  return createNotification({
    user: userId,
    type: 'order_update',
    title: `Order Status: ${statusLabels[status] || status}`,
    message: note || `Your order status has been updated to "${statusLabels[status] || status}"`,
    metadata: { orderId, status },
  });
};

const notifyPayment = (userId, amount, type) => {
  return createNotification({
    user: userId,
    type: 'payment',
    title: `Payment Received: ₹${amount.toLocaleString()}`,
    message: `Your ${type} payment of ₹${amount.toLocaleString()} has been confirmed.`,
    metadata: { amount, type },
  });
};

const notifyBooking = (userId, serviceType, date) => {
  return createNotification({
    user: userId,
    type: 'consultation',
    title: 'Consultation Booked! 📅',
    message: `Your ${serviceType} consultation has been booked for ${new Date(date).toLocaleDateString()}.`,
    metadata: { serviceType, date },
  });
};

module.exports = { createNotification, notifyOrderUpdate, notifyPayment, notifyBooking };
