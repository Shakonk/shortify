import mongoose from 'mongoose';

const urlSchema = new mongoose.Schema(
  {
    originalUrl: {
      type:     String,
      required: true,
      validate: {
        validator: (v) => {
          try { new URL(v); return true; } catch { return false; }
        },
        message: 'Invalid URL format',
      },
    },
    shortCode: {
      type:   String,
      unique: true,
      index:  true,
    },
    alias: {
      type:   String,
      unique: true,
      sparse: true,
    },
    userId:     { type: String, index: true },
    userEmail:  { type: String },
    clickCount: { type: Number, default: 0 },
    isActive:   { type: Boolean, default: true },
    expiresAt:  { type: Date,   default: null },
  },
  { timestamps: true }
);

urlSchema.pre('save', function (next) {
  try {
    const proto = new URL(this.originalUrl).protocol;
    if (!['http:', 'https:'].includes(proto))
      return next(new Error('Only http/https URLs are allowed'));
    next();
  } catch {
    next(new Error('Invalid URL'));
  }
});

export default mongoose.model('Url', urlSchema);