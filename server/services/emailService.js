const { Resend } = require('resend');
const logger = require('../utils/logger');
const dotenv = require('dotenv');
dotenv.config();

let resend = null;
if (process.env.RESEND_API_KEY) {
  resend = new Resend(process.env.RESEND_API_KEY);
}

const FROM_EMAIL = process.env.FROM_EMAIL || 'Sui-Suto <onboarding@resend.dev>';

const sendEmail = async ({ to, subject, html }) => {
  if (!resend) {
    logger.warn(`Email not sent (Resend not configured): ${subject} -> ${to}`);
    return { success: false, message: 'Resend not configured' };
  }
  try {
    const data = await resend.emails.send({ from: FROM_EMAIL, to, subject, html });
    logger.info(`Email sent: ${subject} -> ${to}`);
    return { success: true, data };
  } catch (err) {
    logger.error(`Email failed: ${err.message}`);
    return { success: false, message: err.message };
  }
};

// Email templates
const sendWelcomeEmail = (user) => {
  return sendEmail({
    to: user.email,
    subject: 'Welcome to Sui-Suto by Chandrima! 🧵',
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #FFFDD0; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #800020, #5c0017); padding: 40px; text-align: center;">
          <h1 style="color: #D4AF37; font-size: 28px; margin: 0;">Welcome to Sui-Suto</h1>
          <p style="color: rgba(255,255,255,0.7); margin-top: 8px;">by Chandrima</p>
        </div>
        <div style="padding: 32px;">
          <h2 style="color: #800020; font-size: 20px;">Hello ${user.name}! 👋</h2>
          <p style="color: #4a4a4a; line-height: 1.6;">
            Thank you for joining Sui-Suto by Chandrima. We're thrilled to have you as part of our family!
          </p>
          <p style="color: #4a4a4a; line-height: 1.6;">
            You can now explore our premium designs, book consultations, and get custom tailored ethnic wear 
            crafted just for you.
          </p>
          <div style="text-align: center; margin: 24px 0;">
            <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/gallery" 
               style="display: inline-block; background: linear-gradient(135deg, #D4AF37, #b8941f); color: #000; 
                      padding: 12px 32px; border-radius: 25px; text-decoration: none; font-weight: bold;">
              Explore Designs
            </a>
          </div>
          <p style="color: #8a8a8a; font-size: 12px; text-align: center;">
            Made with ❤️ by Ramesh Das | Sui-Suto by Chandrima
          </p>
        </div>
      </div>
    `,
  });
};

const sendOrderUpdateEmail = (user, order, statusLabel) => {
  return sendEmail({
    to: user.email,
    subject: `Order Update: ${statusLabel} - #${order._id.toString().slice(-6).toUpperCase()}`,
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #FFFDD0; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #800020, #5c0017); padding: 30px; text-align: center;">
          <h1 style="color: #D4AF37; font-size: 24px; margin: 0;">Order Update</h1>
        </div>
        <div style="padding: 32px;">
          <h2 style="color: #800020;">Hi ${user.name},</h2>
          <p style="color: #4a4a4a; line-height: 1.6;">
            Your order <strong>#${order._id.toString().slice(-6).toUpperCase()}</strong> has been updated.
          </p>
          <div style="background: #fff; border-radius: 12px; padding: 20px; margin: 16px 0; border: 1px solid #e0d8c0;">
            <p style="margin: 0; font-size: 14px; color: #8a8a8a;">Current Status</p>
            <p style="margin: 4px 0 0; font-size: 20px; color: #800020; font-weight: bold;">${statusLabel}</p>
          </div>
          <div style="text-align: center; margin: 20px 0;">
            <a href="${process.env.CLIENT_URL || 'http://localhost:5173'}/orders/${order._id}" 
               style="display: inline-block; background: linear-gradient(135deg, #800020, #5c0017); color: #fff; 
                      padding: 12px 32px; border-radius: 25px; text-decoration: none; font-weight: bold;">
              Track Order
            </a>
          </div>
        </div>
      </div>
    `,
  });
};

const sendPasswordResetEmail = (user, resetUrl) => {
  return sendEmail({
    to: user.email,
    subject: 'Reset Your Password - Sui-Suto',
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #FFFDD0; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #800020, #5c0017); padding: 30px; text-align: center;">
          <h1 style="color: #D4AF37; font-size: 24px; margin: 0;">Password Reset</h1>
        </div>
        <div style="padding: 32px;">
          <h2 style="color: #800020;">Hi ${user.name},</h2>
          <p style="color: #4a4a4a; line-height: 1.6;">
            You requested a password reset. Click the button below to reset your password. This link expires in 1 hour.
          </p>
          <div style="text-align: center; margin: 24px 0;">
            <a href="${resetUrl}" 
               style="display: inline-block; background: linear-gradient(135deg, #D4AF37, #b8941f); color: #000; 
                      padding: 12px 32px; border-radius: 25px; text-decoration: none; font-weight: bold;">
              Reset Password
            </a>
          </div>
          <p style="color: #8a8a8a; font-size: 12px;">If you didn't request this, please ignore this email.</p>
        </div>
      </div>
    `,
  });
};

const sendBookingConfirmationEmail = (user, consultation) => {
  return sendEmail({
    to: user.email,
    subject: `Consultation Booked! 📅 - ${new Date(consultation.date).toLocaleDateString()}`,
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #FFFDD0; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #800020, #5c0017); padding: 30px; text-align: center;">
          <h1 style="color: #D4AF37; font-size: 24px; margin: 0;">Consultation Confirmed!</h1>
        </div>
        <div style="padding: 32px;">
          <h2 style="color: #800020;">Hi ${user.name},</h2>
          <p style="color: #4a4a4a;">Your consultation has been booked successfully!</p>
          <div style="background: #fff; border-radius: 12px; padding: 20px; margin: 16px 0; border: 1px solid #e0d8c0;">
            <p><strong>Service:</strong> ${consultation.serviceType}</p>
            <p><strong>Date:</strong> ${new Date(consultation.date).toLocaleDateString()}</p>
            <p><strong>Time:</strong> ${consultation.timeSlot}</p>
            ${consultation.isVideoConsultation ? `<p><strong>Video Call:</strong> <a href="${consultation.meetLink}">${consultation.meetLink}</a></p>` : ''}
          </div>
        </div>
      </div>
    `,
  });
};

const sendPaymentReceiptEmail = (user, payment, order) => {
  return sendEmail({
    to: user.email,
    subject: `Payment Received ✅ - ₹${payment.amount.toLocaleString()}`,
    html: `
      <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; background: #FFFDD0; border-radius: 16px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #800020, #5c0017); padding: 30px; text-align: center;">
          <h1 style="color: #D4AF37; font-size: 24px; margin: 0;">Payment Received</h1>
        </div>
        <div style="padding: 32px;">
          <h2 style="color: #800020;">Thank you, ${user.name}!</h2>
          <div style="background: #fff; border-radius: 12px; padding: 20px; margin: 16px 0; border: 1px solid #e0d8c0;">
            <p><strong>Amount:</strong> ₹${payment.amount.toLocaleString()}</p>
            <p><strong>Type:</strong> ${payment.type}</p>
            <p><strong>Payment ID:</strong> ${payment.razorpayPaymentId || 'N/A'}</p>
            <p><strong>Order:</strong> #${order._id.toString().slice(-6).toUpperCase()}</p>
          </div>
        </div>
      </div>
    `,
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendOrderUpdateEmail,
  sendPasswordResetEmail,
  sendBookingConfirmationEmail,
  sendPaymentReceiptEmail,
};
