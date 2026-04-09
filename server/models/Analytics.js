import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  shortCode: { type: String, required: true, index: true },
  timestamp: { type: Date, default: Date.now, index: true },
  ip:        String,
  country:   String,
  region:    String,
  city:      String,
  lat:       Number,
  lon:       Number,
  browser:   String,
  os:        String,
  device:    String,
  isMobile:  Boolean,
  referer:   String,
  language:  String,
});

analyticsSchema.index({ timestamp: 1 }, { expireAfterSeconds: 7776000 });

export default mongoose.model('Analytics', analyticsSchema);