import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { createToken, publicUser } from '../utils/token.js';
import { protect } from '../middleware/auth.js';

const r = Router();

const STRONG_PASSWORD_RE = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;

r.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone } = req.body || {};
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (!STRONG_PASSWORD_RE.test(String(password))) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters and include both letters and numbers'
      });
    }
    const normalized = String(email).trim().toLowerCase();
    if (await User.exists({ email: normalized })) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    const user = await User.create({
      name: name.trim(),
      email: normalized,
      phone: phone ? String(phone).trim() : '',
      password: await bcrypt.hash(String(password), 12),
      role: 'customer'
    });
    res.status(201).json({ token: createToken(user), user: publicUser(user) });
  } catch (e) {
    console.error('Register error:', e.message);
    res.status(500).json({ message: 'Registration failed' });
  }
});

r.post('/login', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');
    if (!email || !password) return res.status(400).json({ message: 'Email and password are required' });
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    if (user.status === 'blocked') {
      return res.status(403).json({ message: 'Your account is currently suspended. Please contact Kavery Stores.' });
    }
    res.json({ token: createToken(user), user: publicUser(user) });
  } catch (e) {
    console.error('Login error:', e.message);
    res.status(500).json({ message: 'Login failed - server could not reach the database' });
  }
});

r.get('/me', protect, (req, res) => res.json({ user: publicUser(req.user) }));

r.put('/profile', protect, async (req, res) => {
  try {
    const { name, phone, address, city, pincode } = req.body || {};
    const update = {};
    if (name !== undefined && name.trim()) update.name = name.trim();
    if (phone !== undefined) update.phone = String(phone).trim();
    if (address !== undefined) update.address = String(address).trim();
    if (city !== undefined) update.city = String(city).trim();
    if (pincode !== undefined) update.pincode = String(pincode).trim();

    const updated = await User.findByIdAndUpdate(req.user._id, update, { new: true, runValidators: true });
    res.json({ user: publicUser(updated) });
  } catch (e) {
    console.error('Profile update error:', e.message);
    res.status(400).json({ message: 'Could not update account details' });
  }
});

export default r;
