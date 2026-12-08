import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subtitle: { type: String, default: '', trim: true },
  badge: { type: String, default: '', trim: true },
  image: { type: String, default: '/images/kavery-hero.jpg' },
  link: { type: String, default: '/shop' },
  ctaLabel: { type: String, default: 'Browse catalogue' },
  order: { type: Number, default: 0 },
  active: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('HomeBanner', schema);
