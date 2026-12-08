import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import mongoose from 'mongoose';
import multer from 'multer';
import Product from '../models/Product.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { productImageDirectory } from '../utils/productImages.js';

const r = Router();

const allowedImageTypes = new Map([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/gif', '.gif']
]);

const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter(_req, file, callback) {
    if (!allowedImageTypes.has(file.mimetype)) {
      return callback(new Error('Choose a JPEG, PNG, WebP or GIF image.'));
    }
    callback(null, true);
  }
});

function getImageType(buffer) {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  if (buffer.length >= 6 && ['GIF87a', 'GIF89a'].includes(buffer.toString('ascii', 0, 6))) return 'image/gif';
  return null;
}

function normalizeProductInput(input, { isNew = false } = {}) {
  const name = String(input.name || '').trim();
  const category = String(input.category || '').trim().toLowerCase();
  if (!name) return { error: 'Product name is required' };
  if (!category) return { error: 'Category is required' };

  const rawVariants = Array.isArray(input.variants) ? input.variants : [];
  if (!rawVariants.length) return { error: 'Add at least one pack/unit variant' };

  const seenLabels = new Set();
  const variants = [];
  for (const v of rawVariants) {
    const label = String(v.label || '').trim();
    const price = Number(v.price);
    const stock = Number(v.stock);
    if (!label) return { error: 'Every pack variant needs a size/unit label (e.g. 500 g, 1 kg, 1 Piece)' };
    const key = label.toLowerCase();
    if (seenLabels.has(key)) return { error: `Duplicate pack variant "${label}"` };
    if (!Number.isFinite(price) || price < 0) return { error: `Invalid price for ${label}` };
    if (!Number.isFinite(stock) || stock < 0) return { error: `Invalid stock quantity for ${label}` };
    seenLabels.add(key);
    variants.push({
      label,
      price: Math.round(price * 100) / 100,
      stock: Math.floor(stock)
    });
  }

  const positivePrices = variants.filter((v) => v.price > 0).map((v) => v.price);
  const price = positivePrices.length ? Math.min(...positivePrices) : 0;
  const totalStock = variants.reduce((sum, v) => sum + v.stock, 0);

  // Proposal rule: items marked ₹0.00 or with zero quantity will not automatically be published as available for sale.
  let published = input.published !== undefined ? Boolean(input.published) : true;
  if (price <= 0) {
    published = false;
  }
  if (isNew && totalStock <= 0) {
    published = false;
  }

  return {
    product: {
      name,
      category,
      description: String(input.description || '').trim(),
      unitNote: String(input.unitNote || '').trim(),
      image: String(input.image || '').trim(),
      variants,
      price,
      published,
      featured: Boolean(input.featured)
    }
  };
}

// GET /api/products - public storefront catalogue (only published products with price > 0)
r.get('/', async (req, res) => {
  try {
    const query = { published: true, price: { $gt: 0 } };
    if (req.query.category && req.query.category !== 'all') {
      query.category = String(req.query.category).trim().toLowerCase();
    }
    if (req.query.featured === 'true') {
      query.featured = true;
    }
    if (req.query.size && req.query.size !== 'all') {
      query['variants.label'] = String(req.query.size).trim();
    }
    if (req.query.inStock === 'true') {
      query.variants = { $elemMatch: { stock: { $gt: 0 }, price: { $gt: 0 } } };
    }
    if (req.query.q) {
      const escaped = String(req.query.q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (escaped) {
        const rx = new RegExp(escaped, 'i');
        query.$or = [{ name: rx }, { description: rx }, { category: rx }, { unitNote: rx }];
      }
    }

    let sort = { featured: -1, createdAt: -1 };
    if (req.query.sort === 'price_asc') sort = { price: 1, name: 1 };
    else if (req.query.sort === 'price_desc') sort = { price: -1, name: 1 };
    else if (req.query.sort === 'name_asc') sort = { name: 1 };

    const items = await Product.find(query).sort(sort);
    res.json(items);
  } catch (error) {
    console.error('Products fetch error:', error);
    res.status(500).json({ message: 'Could not load products' });
  }
});

// GET /api/products/admin - all products for store administration
r.get('/admin', protect, adminOnly, async (_req, res) => {
  try {
    const items = await Product.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    console.error('Admin products fetch error:', error);
    res.status(500).json({ message: 'Could not load products' });
  }
});

// POST /api/products/image - admin upload product image
r.post('/image', protect, adminOnly, (req, res, next) => {
  imageUpload.single('image')(req, res, (error) => {
    if (error) {
      const status = error.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
      return res.status(status).json({ message: error.message });
    }
    next();
  });
}, async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Choose an image file to upload.' });
  const imageType = getImageType(req.file.buffer);
  const ext = imageType ? allowedImageTypes.get(imageType) : null;
  if (!ext || imageType !== req.file.mimetype) {
    return res.status(415).json({ message: 'The uploaded file is not a valid JPEG, PNG, WebP or GIF image.' });
  }

  const filename = `${randomUUID()}${ext}`;
  await mkdir(productImageDirectory, { recursive: true });
  await writeFile(path.join(productImageDirectory, filename), req.file.buffer);
  res.status(201).json({ image: `/uploads/${filename}` });
});

// GET /api/products/:id - public single product
r.get('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const p = await Product.findById(req.params.id);
    if (!p || !p.published || p.price <= 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(p);
  } catch {
    res.status(400).json({ message: 'Invalid product ID' });
  }
});

// POST /api/products - admin create product
r.post('/', protect, adminOnly, async (req, res) => {
  try {
    const normalized = normalizeProductInput(req.body, { isNew: true });
    if (normalized.error) return res.status(400).json({ message: normalized.error });
    const created = await Product.create(normalized.product);
    res.status(201).json(created);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not create product' });
  }
});

// PUT /api/products/:id - admin update product
r.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const normalized = normalizeProductInput(req.body, { isNew: false });
    if (normalized.error) return res.status(400).json({ message: normalized.error });
    const updated = await Product.findByIdAndUpdate(req.params.id, normalized.product, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not update product' });
  }
});

// PATCH /api/products/:id/inventory - quick stock, availability, or featured update
r.patch('/:id/inventory', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (Array.isArray(req.body.variants)) {
      for (const patch of req.body.variants) {
        const target = product.variants.find((v) => v.label === patch.label);
        if (target) {
          if (patch.stock !== undefined) target.stock = Math.max(0, Math.floor(Number(patch.stock) || 0));
          if (patch.price !== undefined) target.price = Math.max(0, Math.round((Number(patch.price) || 0) * 100) / 100);
        }
      }
    }

    const positivePrices = product.variants.filter((v) => v.price > 0).map((v) => v.price);
    product.price = positivePrices.length ? Math.min(...positivePrices) : 0;

    if (req.body.published !== undefined) {
      if (req.body.published && product.price <= 0) {
        return res.status(400).json({ message: 'Items priced at ₹0.00 cannot be published for sale' });
      }
      product.published = Boolean(req.body.published);
    }
    if (product.price <= 0) product.published = false;

    if (req.body.featured !== undefined) {
      product.featured = Boolean(req.body.featured);
    }

    await product.save();
    res.json(product);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Could not update inventory' });
  }
});

// DELETE /api/products/:id - admin delete product
r.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Product not found' });
    }
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch {
    res.status(400).json({ message: 'Could not delete product' });
  }
});

export default r;
