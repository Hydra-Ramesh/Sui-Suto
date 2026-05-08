const logger = require('../utils/logger');

const TWILIO_SID = process.env.TWILIO_ACCOUNT_SID;
const TWILIO_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const TWILIO_WA_NUMBER = process.env.TWILIO_WHATSAPP_NUMBER || 'whatsapp:+14155238886';

let twilioClient = null;
try {
  if (TWILIO_SID && TWILIO_TOKEN) {
    const twilio = require('twilio');
    twilioClient = twilio(TWILIO_SID, TWILIO_TOKEN);
  }
} catch (err) {
  logger.warn('Twilio not available');
}

const sendWhatsAppMessage = async (to, message) => {
  if (!twilioClient) {
    logger.warn(`WhatsApp not sent (Twilio not configured): ${to}`);
    return { success: false };
  }
  try {
    const result = await twilioClient.messages.create({
      from: TWILIO_WA_NUMBER,
      to: `whatsapp:+91${to.replace(/\D/g, '').slice(-10)}`,
      body: message,
    });
    logger.info(`WhatsApp sent to ${to}: ${result.sid}`);
    return { success: true, sid: result.sid };
  } catch (err) {
    logger.error(`WhatsApp error: ${err.message}`);
    return { success: false, error: err.message };
  }
};

const sendOrderStatusWhatsApp = (mobile, orderRef, status) => {
  const message = `🧵 *Sui-Suto Order Update*\n\nOrder: #${orderRef}\nStatus: ${status}\n\nTrack: ${process.env.CLIENT_URL || 'http://localhost:5173'}/orders/${orderRef}\n\nThank you for choosing Sui-Suto by Chandrima! ❤️`;
  return sendWhatsAppMessage(mobile, message);
};

const sendConsultationReminderWhatsApp = (mobile, date, timeSlot, meetLink) => {
  let message = `📅 *Sui-Suto Reminder*\n\nYour consultation is scheduled:\n📆 ${date}\n⏰ ${timeSlot}`;
  if (meetLink) message += `\n\n📹 Video Call: ${meetLink}`;
  message += `\n\nSee you soon! 🧵`;
  return sendWhatsAppMessage(mobile, message);
};

module.exports = { sendWhatsAppMessage, sendOrderStatusWhatsApp, sendConsultationReminderWhatsApp };
