import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, required: true, trim: true, maxlength: 100 },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
    validate: Number.isInteger
  },
  comment: { type: String, required: true, trim: true, maxlength: 1000 }
}, { timestamps: true });

schema.index({ product: 1, customer: 1 }, { unique: true });

export default mongoose.model('Review', schema);
