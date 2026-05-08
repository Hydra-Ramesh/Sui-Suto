const express = require('express');
const crypto = require('crypto');
const User = require('../models/User');
const { protect, setTokenCookie } = require('../middleware/auth');
const { sendWelcomeEmail, sendPasswordResetEmail } = require('../services/emailService');
const logger = require('../utils/logger');

const router = express.Router();

// POST /api/auth/register — email + mobile + password + name
router.post('/register', async (req, res) => {
  try {
    const { name, email, mobile, password } = req.body;
    if (!name || !email || !mobile || !password) {
      return res.status(400).json({ message: 'All fields are required (name, email, mobile, password)' });
    }
    // Check duplicate email
    const existingEmail = await User.findOne({ email: email.toLowerCase() });
    if (existingEmail) return res.status(400).json({ message: 'Email already registered' });
    // Check duplicate mobile
    const existingMobile = await User.findOne({ mobile });
    if (existingMobile) return res.status(400).json({ message: 'Mobile number already registered' });

    const user = await User.create({ name, email: email.toLowerCase(), mobile, password });
    setTokenCookie(res, user._id);
    logger.info(`User registered: ${user.email}`);

    // Send onboarding email via Resend
    sendWelcomeEmail(user).catch((err) => logger.error(`Welcome email failed: ${err.message}`));

    res.status(201).json({ user });
  } catch (err) {
    logger.error(`Register error: ${err.message}`);
    res.status(500).json({ message: 'Registration failed' });
  }
});

// POST /api/auth/login — (email OR mobile) + password
router.post('/login', async (req, res) => {
  try {
    const { identifier, password } = req.body;
    if (!identifier || !password) {
      return res.status(400).json({ message: 'Email/mobile and password are required' });
    }
    // Find by email or mobile
    const user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { mobile: identifier }],
    });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

    setTokenCookie(res, user._id);
    logger.info(`User logged in: ${user.email}`);
    res.json({ user });
  } catch (err) {
    logger.error(`Login error: ${err.message}`);
    res.status(500).json({ message: 'Login failed' });
  }
});

// POST /api/auth/logout
router.post('/logout', (req, res) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.json({ message: 'Logged out' });
});

// GET /api/auth/me
router.get('/me', protect, (req, res) => {
  res.json({ user: req.user });
});

// PUT /api/auth/profile — update name, photo, dob (NOT email/mobile)
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, photo, dob } = req.body;
    const updates = {};
    if (name) updates.name = name;
    if (photo) updates.photo = photo;
    if (dob) updates.dob = dob;

    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
    res.json({ user });
  } catch (err) {
    logger.error(`Profile update error: ${err.message}`);
    res.status(500).json({ message: 'Profile update failed' });
  }
});

// POST /api/auth/addresses — add address
router.post('/addresses', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (req.body.isDefault) {
      user.addresses.forEach((a) => (a.isDefault = false));
    }
    user.addresses.push(req.body);
    await user.save();
    res.status(201).json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Failed to add address' });
  }
});

// PUT /api/auth/addresses/:id — update address
router.put('/addresses/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const addr = user.addresses.id(req.params.id);
    if (!addr) return res.status(404).json({ message: 'Address not found' });
    if (req.body.isDefault) user.addresses.forEach((a) => (a.isDefault = false));
    Object.assign(addr, req.body);
    await user.save();
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update address' });
  }
});

// DELETE /api/auth/addresses/:id
router.delete('/addresses/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.addresses.pull(req.params.id);
    await user.save();
    res.json({ user });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete address' });
  }
});

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req, res) => {
  try {
    const { identifier, method } = req.body; // method: 'email' or 'sms'
    const user = await User.findOne({
      $or: [{ email: identifier?.toLowerCase() }, { mobile: identifier }],
    });
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (method === 'sms') {
      // Generate OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      user.resetOTP = otp;
      user.resetOTPExpiry = Date.now() + 10 * 60 * 1000; // 10 min
      await user.save();
      // TODO: Send OTP via SMS service
      return res.json({ message: 'OTP sent to your mobile number', method: 'sms' });
    } else {
      // Generate token for email reset
      const token = crypto.randomBytes(32).toString('hex');
      user.resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');
      user.resetPasswordExpiry = Date.now() + 60 * 60 * 1000; // 1 hour
      await user.save();
      // Send reset email via Resend
      const resetUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/reset-password?token=${token}`;
      sendPasswordResetEmail(user, resetUrl).catch((err) => logger.error(`Reset email failed: ${err.message}`));
      return res.json({ message: 'Reset link sent to your email', method: 'email' });
    }
  } catch (err) {
    logger.error(`Forgot password error: ${err.message}`);
    res.status(500).json({ message: 'Request failed' });
  }
});

// POST /api/auth/reset-password
router.post('/reset-password', async (req, res) => {
  try {
    const { token, otp, identifier, newPassword } = req.body;
    let user;

    if (otp) {
      user = await User.findOne({
        $or: [{ email: identifier?.toLowerCase() }, { mobile: identifier }],
        resetOTP: otp,
        resetOTPExpiry: { $gt: Date.now() },
      });
    } else if (token) {
      const hashedToken = crypto.createHash('sha256').update(token).digest('hex');
      user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpiry: { $gt: Date.now() },
      });
    }

    if (!user) return res.status(400).json({ message: 'Invalid or expired token/OTP' });

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpiry = undefined;
    user.resetOTP = undefined;
    user.resetOTPExpiry = undefined;
    await user.save();

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    logger.error(`Reset password error: ${err.message}`);
    res.status(500).json({ message: 'Reset failed' });
  }
});

module.exports = router;
