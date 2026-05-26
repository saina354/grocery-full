const express = require('express');
const router  = express.Router();
const jwt     = require('jsonwebtoken');
const User    = require('../models/User');
const { protect } = require('../middleware/auth');
const { transporter } = require('../config/nodemailer'); // ✅ Destructure karo

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// OTP temporary storage
const otpStore = new Map(); // ← naya add

// OTP generate function
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString(); // ← naya add
}

// ─── POST /api/auth/register ──────────────────────────────────
// ✅ SIRF YAHI ROUTE BADLA HAI — baaki sab same hai
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ message: 'Name, email and password are required' });

    if (await User.findOne({ email }))
      return res.status(400).json({ message: 'Email already registered' });

    // OTP banao aur temporarily store karo
    const otp = generateOTP();
    otpStore.set(email, {
      otp,
      name,
      email,
      password,
      phone,
      expiry: Date.now() + 5 * 60 * 1000, // 5 min
    });

    // User ko OTP email bhejo
    await transporter.sendMail({
      from: `"Grocery App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Verify your email - OTP',
      html: `
        <h2>Welcome ${name}!</h2>
        <p>Your OTP to verify your account:</p>
        <h1 style="letter-spacing:8px; color:#16a34a;">${otp}</h1>
        <p>Valid for <b>5 minutes</b> only.</p>
      `,
    });

    // Admin ko notification bhejo
    await transporter.sendMail({
      from: `"Grocery App" <${process.env.EMAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: 'New User Registration Attempt',
      html: `
        <h2>New user trying to register!</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone || 'Not provided'}</p>
        <p>OTP verify hone ke baad account activate hoga.</p>
      `,
    });

    res.status(200).json({ message: 'OTP sent to your email. Please verify.' });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── POST /api/auth/verify-otp ───────────────────────────────
// ✅ NAYA ROUTE — OTP verify karke user save karta hai
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    const record = otpStore.get(email);

    if (!record)
      return res.status(400).json({ message: 'OTP not found. Please register again.' });

    if (Date.now() > record.expiry) {
      otpStore.delete(email);
      return res.status(400).json({ message: 'OTP expired. Please register again.' });
    }

    if (record.otp !== otp)
      return res.status(400).json({ message: 'Wrong OTP. Please try again.' });

    // OTP sahi hai — ab user DB mein save karo
    const user = await User.create({
      name: record.name,
      email: record.email,
      password: record.password,
      phone: record.phone,
    });

    otpStore.delete(email); // cleanup

    res.status(201).json({ user, token: generateToken(user._id) });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── POST /api/auth/resend-otp ───────────────────────────────
// ✅ NAYA ROUTE — OTP expire ho jaye toh dobara bhejo
router.post('/resend-otp', async (req, res) => {
  try {
    const { email } = req.body;
    const record = otpStore.get(email);

    if (!record)
      return res.status(400).json({ message: 'Session expired. Please register again.' });

    const otp = generateOTP();
    record.otp = otp;
    record.expiry = Date.now() + 5 * 60 * 1000;
    otpStore.set(email, record);

    await transporter.sendMail({
      from: `"Grocery App" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: 'Your new OTP',
      html: `
        <h2>New OTP Request</h2>
        <p>Your new OTP:</p>
        <h1 style="letter-spacing:8px; color:#16a34a;">${otp}</h1>
        <p>Valid for <b>5 minutes</b> only.</p>
      `,
    });

    res.status(200).json({ message: 'New OTP sent!' });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── POST /api/auth/login ─────────────────────────────────────
// ✅ SAME — kuch nahi badla
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: 'Invalid email or password' });

    res.json({ user, token: generateToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── GET /api/auth/me ─────────────────────────────────────────
router.get('/me', protect, (req, res) => res.json(req.user));

// ─── PUT /api/auth/profile ────────────────────────────────────
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, phone, address } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, phone, address },
      { new: true, runValidators: true }
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ─── PUT /api/auth/change-password ───────────────────────────
router.put('/change-password', protect, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id);
    if (!(await user.comparePassword(currentPassword)))
      return res.status(400).json({ message: 'Current password is incorrect' });
    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password updated successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;