import { Router } from 'express';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Order from '../models/Order.js';
import { protect, adminOnly } from '../middleware/auth.js';

const r = Router();

// GET /api/customers - admin only
r.get('/', protect, adminOnly, async (req, res) => {
  try {
    const customers = await User.find({ role: 'customer' }).sort({ createdAt: -1 });

    // Aggregate orders for each customer
    const orderStats = await Order.aggregate([
      {
        $group: {
          _id: '$email',
          orderCount: { $sum: 1 },
          totalSpent: {
            $sum: {
              $cond: [{ $ne: ['$status', 'Cancelled'] }, '$total', 0]
            }
          },
          lastOrderDate: { $max: '$createdAt' }
        }
      }
    ]);
    const statMap = new Map(orderStats.map(s => [s._id?.toLowerCase(), s]));

    const result = customers.map(c => {
      const stats = statMap.get(c.email.toLowerCase()) || { orderCount: 0, totalSpent: 0, lastOrderDate: null };
      return {
        id: c._id,
        _id: c._id,
        name: c.name,
        email: c.email,
        phone: c.phone || '',
        status: c.status || 'active',
        role: c.role,
        orderCount: stats.orderCount,
        totalSpent: Math.round(stats.totalSpent * 100) / 100,
        lastOrderDate: stats.lastOrderDate,
        createdAt: c.createdAt
      };
    });

    res.json(result);
  } catch (error) {
    console.error('Customers fetch error:', error);
    res.status(500).json({ message: 'Could not load customers' });
  }
});

// GET /api/customers/:id/orders - admin only
r.get('/:id/orders', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    const customer = await User.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    const orders = await Order.find({
      $or: [{ customer: customer._id }, { email: customer.email }]
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(400).json({ message: 'Could not load customer orders' });
  }
});

// POST /api/customers - admin create customer
r.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, email, password, phone, status } = req.body;
    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({ message: 'Name and email are required' });
    }
    const normalized = email.trim().toLowerCase();
    if (await User.exists({ email: normalized })) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const pass = password && password.length >= 8 ? password : 'customer' + Math.random().toString(36).slice(-6);
    const hashedPassword = await bcrypt.hash(pass, 12);

    const customer = await User.create({
      name: name.trim(),
      email: normalized,
      password: hashedPassword,
      phone: phone?.trim() || '',
      status: status === 'blocked' ? 'blocked' : 'active',
      role: 'customer'
    });

    res.status(201).json({
      id: customer._id,
      _id: customer._id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      status: customer.status,
      role: customer.role,
      orderCount: 0,
      totalSpent: 0,
      createdAt: customer.createdAt
    });
  } catch (error) {
    console.error('Create customer error:', error);
    res.status(400).json({ message: error.message || 'Could not create customer' });
  }
});

// PUT /api/customers/:id - admin update customer
r.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    const { name, email, phone, status, password } = req.body;
    const updateData = {};
    if (name !== undefined) updateData.name = name.trim();
    if (email !== undefined) updateData.email = email.trim().toLowerCase();
    if (phone !== undefined) updateData.phone = phone.trim();
    if (status !== undefined) updateData.status = status === 'blocked' ? 'blocked' : 'active';
    if (password && password.trim().length >= 8) {
      updateData.password = await bcrypt.hash(password.trim(), 12);
    }

    const customer = await User.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!customer) return res.status(404).json({ message: 'Customer not found' });

    res.json({
      id: customer._id,
      _id: customer._id,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      status: customer.status,
      role: customer.role,
      createdAt: customer.createdAt
    });
  } catch (error) {
    console.error('Update customer error:', error);
    res.status(400).json({ message: error.message || 'Could not update customer' });
  }
});

// DELETE /api/customers/:id - admin delete customer
r.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    const customer = await User.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    if (customer.role === 'admin') {
      return res.status(403).json({ message: 'Admin accounts cannot be deleted here' });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    console.error('Delete customer error:', error);
    res.status(400).json({ message: error.message || 'Could not delete customer' });
  }
});

export default r;
