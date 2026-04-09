import express from 'express';
import Url from '../models/Url.js';
import { captureClick } from '../services/analytics.js';

const router = express.Router();

router.get('/:code', async (req, res) => {
  try {
    const { code } = req.params;

    const url = await Url.findOne({
      $or: [{ shortCode: code }, { alias: code }],
      isActive: true,
    }).lean();

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    if (url.expiresAt && url.expiresAt < new Date()) {
      return res.status(410).json({ error: 'This link has expired' });
    }

    captureClick(code, req).catch((err) =>
      console.error('Analytics write failed:', err.message)
    );

    Url.updateOne(
      { $or: [{ shortCode: code }, { alias: code }] },
      { $inc: { clickCount: 1 } }
    ).exec();

    res.setHeader('Cache-Control', 'no-store');
    return res.redirect(302, url.originalUrl);
  } catch (err) {
    console.error('Redirect error:', err.message);
    return res.status(500).json({ error: err.message });
  }
});

export default router;