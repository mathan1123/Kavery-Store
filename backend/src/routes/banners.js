import { Router } from 'express';
import mongoose from 'mongoose';
import HomeBanner from '../models/HomeBanner.js';
import { protect, adminOnly } from '../middleware/auth.js';

const r = Router();

const ALLOWED_THEMES = ['green', 'amber', 'forest', 'emerald', 'teal', 'orange', 'crimson', 'indigo', 'purple', 'slate'];

// GET /api/banners - public banners (active filtering handled on storefront so hidden state is distinguished from unseeded defaults)
r.get('/', async (_req, res) => {
  try {
    const banners = await HomeBanner.find().sort({ order: 1, createdAt: 1 });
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
    const {
      placement, theme, title, titleTa, subtitle, subtitleTa, badge, badgeTa,
      image, link, ctaLabel, ctaLabelTa, order, active
    } = req.body;
    if (!title?.trim()) return res.status(400).json({ message: 'Banner title is required' });
    const safePlacement = placement === 'spotlight' ? 'spotlight' : 'hero';
    const safeTheme = ALLOWED_THEMES.includes(theme) ? theme : 'green';
    const banner = await HomeBanner.create({
      placement: safePlacement,
      theme: safeTheme,
      title: title.trim(),
      titleTa: titleTa?.trim() || '',
      subtitle: subtitle?.trim() || '',
      subtitleTa: subtitleTa?.trim() || '',
      badge: badge?.trim() || '',
      badgeTa: badgeTa?.trim() || '',
      image: image?.trim() || (safePlacement === 'spotlight' ? '/images/categories/cat-rice.svg' : '/images/hero-fresh-groceries.jpg'),
      link: link?.trim() || '/shop',
      ctaLabel: ctaLabel?.trim() || 'Shop Now',
      ctaLabelTa: ctaLabelTa?.trim() || '',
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
    const {
      placement, theme, title, titleTa, subtitle, subtitleTa, badge, badgeTa,
      image, link, ctaLabel, ctaLabelTa, order, active
    } = req.body;
    const update = {};
    if (placement !== undefined) update.placement = placement === 'spotlight' ? 'spotlight' : 'hero';
    if (theme !== undefined && ALLOWED_THEMES.includes(theme)) update.theme = theme;
    if (title !== undefined) update.title = title.trim();
    if (titleTa !== undefined) update.titleTa = titleTa.trim();
    if (subtitle !== undefined) update.subtitle = subtitle.trim();
    if (subtitleTa !== undefined) update.subtitleTa = subtitleTa.trim();
    if (badge !== undefined) update.badge = badge.trim();
    if (badgeTa !== undefined) update.badgeTa = badgeTa.trim();
    if (image !== undefined) update.image = image.trim();
    if (link !== undefined) update.link = link.trim();
    if (ctaLabel !== undefined) update.ctaLabel = ctaLabel.trim();
    if (ctaLabelTa !== undefined) update.ctaLabelTa = ctaLabelTa.trim();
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
