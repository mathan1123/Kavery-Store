import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
  description: { type: String, default: '', trim: true },
  image: { type: String, default: '' },
  accentColor: { type: String, default: '#0F766E' },
  order: { type: Number, default: 0 },
  featured: { type: Boolean, default: true },
  active: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('Category', schema);
