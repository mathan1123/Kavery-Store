import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  placement: { type: String, enum: ['hero', 'spotlight'], default: 'hero' },
  theme: {
    type: String,
    enum: ['green', 'amber', 'forest', 'emerald', 'teal', 'orange', 'crimson', 'indigo', 'purple', 'slate'],
    default: 'green'
  },
  title: { type: String, required: true, trim: true },
  titleTa: { type: String, default: '', trim: true },
  subtitle: { type: String, default: '', trim: true },
  subtitleTa: { type: String, default: '', trim: true },
  badge: { type: String, default: '', trim: true },
  badgeTa: { type: String, default: '', trim: true },
  image: { type: String, default: '/images/hero-fresh-groceries.jpg' },
  link: { type: String, default: '/shop' },
  ctaLabel: { type: String, default: 'Shop Now' },
  ctaLabelTa: { type: String, default: '', trim: true },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('HomeBanner', schema);
