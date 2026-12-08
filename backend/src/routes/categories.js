import { Router } from 'express';
import mongoose from 'mongoose';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';

const r = Router();

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

// GET /api/categories - public list with sellable product count
r.get('/', async (_req, res) => {
  try {
    const categories = await Category.find().sort({ order: 1, createdAt: 1 });
    const productCounts = await Product.aggregate([
      { $match: { published: true, price: { $gt: 0 } } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    const countMap = new Map(productCounts.map((item) => [String(item._id || '').toLowerCase(), item.count]));

    const result = categories.map((cat) => ({
      ...cat.toObject(),
      id: cat.slug,
      productCount: countMap.get(cat.slug) || countMap.get(cat.name.toLowerCase()) || 0
    }));

    res.json(result);
  } catch (error) {
    console.error('Categories fetch error:', error);
    res.status(500).json({ message: 'Could not load categories' });
  }
});

// POST /api/categories - admin only
r.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { name, description, image, accentColor, order, active, featured } = req.body;
    if (!name?.trim()) return res.status(400).json({ message: 'Category name is required' });

    let slug = slugify(req.body.slug || name);
    if (!slug) slug = 'cat-' + Date.now().toString(36);
    if (await Category.findOne({ slug })) {
      slug = `${slug}-${Date.now().toString().slice(-4)}`;
    }

    const category = await Category.create({
      name: name.trim(),
      slug,
      description: description?.trim() || '',
      image: image?.trim() || '',
      accentColor: accentColor?.trim() || '#0F766E',
      order: Number(order) || 0,
      active: active !== false,
      featured: featured !== false
    });

    res.status(201).json({ ...category.toObject(), id: category.slug });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(400).json({ message: error.message || 'Could not create category' });
  }
});

// PUT /api/categories/:id - admin only
r.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Category not found' });
    }
    const { name, slug, description, image, accentColor, order, active, featured } = req.body;
    const updateData = {};
    if (name !== undefined) updateData.name = name.trim();
    if (slug !== undefined && slug.trim()) updateData.slug = slugify(slug);
    if (description !== undefined) updateData.description = description.trim();
    if (image !== undefined) updateData.image = image.trim();
    if (accentColor !== undefined) updateData.accentColor = accentColor.trim();
    if (order !== undefined) updateData.order = Number(order) || 0;
    if (active !== undefined) updateData.active = Boolean(active);
    if (featured !== undefined) updateData.featured = Boolean(featured);

    const category = await Category.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json({ ...category.toObject(), id: category.slug });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(400).json({ message: error.message || 'Could not update category' });
  }
});

// DELETE /api/categories/:id - admin only
r.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Category not found' });
    }
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });

    const count = await Product.countDocuments({ category: category.slug });
    if (count > 0 && req.query.force !== 'true') {
      return res.status(400).json({
        message: `Cannot delete: ${count} product(s) belong to "${category.name}". Reassign or remove those products first.`
      });
    }

    await Category.findByIdAndDelete(req.params.id);
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(400).json({ message: error.message || 'Could not delete category' });
  }
});

export default r;
