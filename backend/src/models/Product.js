import mongoose from 'mongoose';

const variantSchema = new mongoose.Schema({
  label: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 }
}, { _id: false });

const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true, lowercase: true },
  description: { type: String, default: '', trim: true },
  unitNote: { type: String, default: '', trim: true },
  image: { type: String, default: '' },
  variants: {
    type: [variantSchema],
    validate: {
      validator: (v) => Array.isArray(v) && v.length > 0,
      message: 'Add at least one pack or unit variant'
    }
  },
  price: { type: Number, required: true, min: 0, default: 0 },
  published: { type: Boolean, default: true },
  featured: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model('Product', schema);
