import { Router } from 'express';
import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Review from '../models/Review.js';
import { protect } from '../middleware/auth.js';

const r = Router();

function customerOnly(req, res, next) {
  if (req.user?.role !== 'customer') {
    return res.status(403).json({ message: 'A customer account is required to review products' });
  }
  next();
}

function serializeReview(review) {
  return {
    id: String(review._id),
    customerName: review.customerName,
    rating: review.rating,
    comment: review.comment,
    createdAt: review.createdAt
  };
}

function validProductId(productId, res) {
  if (!mongoose.isValidObjectId(productId)) {
    res.status(400).json({ message: 'Invalid product ID' });
    return false;
  }
  return true;
}

// GET /api/reviews/:productId/mine - check purchase eligibility and load the customer's review
r.get('/:productId/mine', protect, customerOnly, async (req, res) => {
  if (!validProductId(req.params.productId, res)) return;
  try {
    const [purchase, review] = await Promise.all([
      Order.exists({
        customer: req.user._id,
        status: { $ne: 'Cancelled' },
        'items.productId': req.params.productId
      }),
      Review.findOne({ product: req.params.productId, customer: req.user._id }).lean()
    ]);
    res.json({
      eligible: Boolean(purchase),
      review: review ? serializeReview(review) : null
    });
  } catch (error) {
    console.error('Customer review lookup error:', error);
    res.status(500).json({ message: 'Could not load your review status' });
  }
});

// GET /api/reviews/:productId - public product reviews
r.get('/:productId', async (req, res) => {
  if (!validProductId(req.params.productId, res)) return;
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .sort({ createdAt: -1 })
      .lean();
    res.json(reviews.map(serializeReview));
  } catch (error) {
    console.error('Product reviews fetch error:', error);
    res.status(500).json({ message: 'Could not load product reviews' });
  }
});

// POST /api/reviews/:productId - create or update a verified customer's review
r.post('/:productId', protect, customerOnly, async (req, res) => {
  if (!validProductId(req.params.productId, res)) return;
  const rating = Number(req.body?.rating);
  const comment = typeof req.body?.comment === 'string' ? req.body.comment.trim() : '';
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ message: 'Choose a rating from 1 to 5 stars' });
  }
  if (!comment || comment.length > 1000) {
    return res.status(400).json({ message: 'Write a review of up to 1000 characters' });
  }

  try {
    const [product, purchase] = await Promise.all([
      Product.exists({ _id: req.params.productId }),
      Order.exists({
        customer: req.user._id,
        status: { $ne: 'Cancelled' },
        'items.productId': req.params.productId
      })
    ]);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (!purchase) {
      return res.status(403).json({ message: 'You can review this product after purchasing it' });
    }

    const review = await Review.findOneAndUpdate(
      { product: req.params.productId, customer: req.user._id },
      {
        $set: {
          customerName: req.user.name,
          rating,
          comment
        },
        $setOnInsert: {
          product: req.params.productId,
          customer: req.user._id
        }
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    ).lean();
    res.status(200).json(serializeReview(review));
  } catch (error) {
    console.error('Product review save error:', error);
    res.status(500).json({ message: 'Could not save your review' });
  }
});

export default r;
