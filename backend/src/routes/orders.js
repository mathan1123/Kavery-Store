import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';

const r = Router();

const ALLOWED_PAYMENTS = ['Cash on Delivery', 'Online Payment'];
const ALLOWED_STATUSES = ['Pending', 'Confirmed', 'Packed', 'Dispatched', 'Delivered', 'Cancelled'];

// POST /api/orders/payment-session - prepares online gateway session (gateway credentials configured via env when live)
r.post('/payment-session', protect, async (req, res) => {
  try {
    const amount = Number(req.body?.amount);
    if (!Number.isFinite(amount) || amount <= 0) {
      return res.status(400).json({ message: 'Invalid payment amount' });
    }
    const mode = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET ? 'gateway' : 'test-gateway';
    res.json({
      mode,
      gatewayName: 'Kavery Online Payment Gateway',
      sessionId: `PAY-${randomUUID().slice(0, 8).toUpperCase()}`,
      amount: Math.round(amount * 100) / 100,
      currency: 'INR'
    });
  } catch (error) {
    res.status(400).json({ message: 'Could not initialize payment session' });
  }
});

// POST /api/orders - place customer order
r.post('/', protect, async (req, res) => {
  try {
    const { items, customerName, phone, address, city, pincode, notes, payment, paymentReference } = req.body;
    if (!Array.isArray(items) || !items.length) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }
    if (!customerName?.trim() || !phone?.trim() || !address?.trim()) {
      return res.status(400).json({ message: 'Customer name, phone number and delivery address are required' });
    }
    if (!ALLOWED_PAYMENTS.includes(payment)) {
      return res.status(400).json({ message: 'Choose Cash on Delivery or Online Payment' });
    }
    if (payment === 'Online Payment' && !String(paymentReference || '').trim()) {
      return res.status(400).json({ message: 'Complete the online payment before confirming your order' });
    }

    const productMap = new Map();
    const orderItems = [];

    for (const line of items) {
      if (!Number.isInteger(line.qty) || line.qty < 1) {
        return res.status(400).json({ message: 'Item quantities must be positive whole numbers' });
      }

      let product = productMap.get(line.productId);
      if (!product) {
        if (mongoose.isValidObjectId(line.productId)) {
          product = await Product.findById(line.productId);
        } else if (line.productName) {
          product = await Product.findOne({ name: String(line.productName).trim() });
        }
        if (!product || !product.published || product.price <= 0) {
          return res.status(400).json({ message: 'One or more products are currently unavailable' });
        }
        productMap.set(String(line.productId), product);
      }

      const variant = product.variants.find((v) => v.label === line.variantLabel);
      if (!variant || variant.price <= 0) {
        return res.status(409).json({ message: `${line.variantLabel} is unavailable for ${product.name}` });
      }

      const alreadyOrdered = orderItems
        .filter((item) => item.productId === String(product._id) && item.variantLabel === variant.label)
        .reduce((sum, item) => sum + item.qty, 0);

      if (variant.stock < alreadyOrdered + line.qty) {
        return res.status(409).json({
          message: `Only ${Math.max(0, variant.stock - alreadyOrdered)} left in stock for ${product.name} (${variant.label})`
        });
      }

      orderItems.push({
        productId: String(product._id),
        name: product.name,
        image: product.image,
        category: product.category,
        variantLabel: variant.label,
        qty: line.qty,
        price: variant.price
      });
    }

    const subtotal = Math.round(orderItems.reduce((sum, item) => sum + item.price * item.qty, 0) * 100) / 100;
    const total = subtotal;

    // Deduct stock
    for (const item of orderItems) {
      const product = productMap.get(item.productId);
      const variant = product.variants.find((v) => v.label === item.variantLabel);
      if (variant) variant.stock = Math.max(0, variant.stock - item.qty);
    }
    for (const product of productMap.values()) {
      await product.save();
    }

    const order = await Order.create({
      orderNumber: `KS-${Date.now().toString().slice(-7)}`,
      customer: req.user._id,
      customerName: customerName.trim(),
      email: req.user.email,
      phone: phone.trim(),
      address: address.trim(),
      city: city?.trim() || 'Karur',
      pincode: pincode?.trim() || '',
      notes: notes?.trim() || '',
      payment,
      paymentStatus: payment === 'Online Payment' ? 'Paid' : 'Pending',
      paymentReference: payment === 'Online Payment' ? String(paymentReference).trim() : '',
      items: orderItems,
      subtotal,
      total
    });

    res.status(201).json(order);
  } catch (error) {
    console.error('Order creation error:', error);
    res.status(400).json({ message: error.message || 'Could not place order' });
  }
});

// GET /api/orders/mine - customer order history
r.get('/mine', protect, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: 'Could not load orders' });
  }
});

// GET /api/orders/summary - basic sales & order summary for store administration
r.get('/summary', protect, adminOnly, async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    const activeOrders = orders.filter((o) => o.status !== 'Cancelled');
    const totalRevenue = Math.round(activeOrders.reduce((sum, o) => sum + o.total, 0) * 100) / 100;
    const statusCounts = ALLOWED_STATUSES.reduce((acc, s) => ({ ...acc, [s]: 0 }), {});
    for (const o of orders) {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
    }
    res.json({
      totalOrders: orders.length,
      totalRevenue,
      codOrders: activeOrders.filter((o) => o.payment === 'Cash on Delivery').length,
      onlineOrders: activeOrders.filter((o) => o.payment === 'Online Payment').length,
      statusCounts
    });
  } catch {
    res.status(500).json({ message: 'Could not load order summary' });
  }
});

// GET /api/orders - admin all orders
r.get('/', protect, adminOnly, async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch {
    res.status(500).json({ message: 'Could not load orders' });
  }
});

// PATCH /api/orders/:id/status - admin update order status
r.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const status = req.body?.status;
    if (!ALLOWED_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }
    const order = await Order.findOneAndUpdate(
      {
        $or: [
          { orderNumber: req.params.id },
          { _id: req.params.id.match(/^[0-9a-fA-F]{24}$/) ? req.params.id : null }
        ]
      },
      { status },
      { new: true }
    );
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json(order);
  } catch {
    res.status(400).json({ message: 'Could not update order status' });
  }
});

export default r;
