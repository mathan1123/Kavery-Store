import { Router } from 'express';
import mongoose from 'mongoose';
import HomeBanner from '../models/HomeBanner.js';
import { protect, adminOnly } from '../middleware/auth.js';

const r = Router();

// GET /api/banners - public active banners
r.get('/', async (_req, res) => {
  try {
    const banners = await HomeBanner.find({ active: true }).sort({ order: 1, createdAt: 1 });
    res.json(banners);
  } catch (error) {
    console.error('Banners fetch error:', error);
    res.status(500).json({ message: 'Could not load homepage banners' });
  }
});

// GET /api/banners/admin - all banners for admin
r.get('/admin', protect, adminOnly, async (_req, res) => {
  try {
    const banners = await HomeBanner.find().sort({ order: 1, createdAt: 1 });
    res.json(banners);
  } catch (error) {
    console.error('Admin banners fetch error:', error);
    res.status(500).json({ message: 'Could not load banners' });
  }
});

// POST /api/banners - admin create banner
r.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, subtitle, badge, image, link, ctaLabel, order, active } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: 'Banner title is required' });
    const banner = await HomeBanner.create({
      title: title.trim(),
      subtitle: subtitle?.trim() || '',
      badge: badge?.trim() || '',
      image: image?.trim() || '/images/kavery-hero.jpg',
      link: link?.trim() || '/shop',
      ctaLabel: ctaLabel?.trim() || 'Browse catalogue',
      order: Number(order) || 0,
      active: active !== false
    });
    res.status(201).json(banner);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not create banner' });
  }
});

// PUT /api/banners/:id - admin update banner
r.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Banner not found' });
    }
    const { title, subtitle, badge, image, link, ctaLabel, order, active } = req.body;
    const update = {};
    if (title !== undefined) update.title = title.trim();
    if (subtitle !== undefined) update.subtitle = subtitle.trim();
    if (badge !== undefined) update.badge = badge.trim();
    if (image !== undefined) update.image = image.trim();
    if (link !== undefined) update.link = link.trim();
    if (ctaLabel !== undefined) update.ctaLabel = ctaLabel.trim();
    if (order !== undefined) update.order = Number(order) || 0;
    if (active !== undefined) update.active = Boolean(active);

    const banner = await HomeBanner.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!banner) return res.status(404).json({ message: 'Banner not found' });
    res.json(banner);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not update banner' });
  }
});

// DELETE /api/banners/:id - admin delete banner
r.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Banner not found' });
    }
    const deleted = await HomeBanner.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Banner not found' });
    res.json({ message: 'Banner deleted' });
  } catch (error) {
    res.status(400).json({ message: 'Could not delete banner' });
  }
});

export default r;
