import express from 'express';
import Analytics from '../models/Analytics.js';
import Url from '../models/Url.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/urls', authMiddleware, async (req, res) => {
  try {
    const urls = await Url.find({
      isActive: true,
      userId:   req.userId,
    })
      .sort({ createdAt: -1 })
      .lean();
    res.json(urls);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/stats/:code', authMiddleware, async (req, res) => {
  try {
    const { code } = req.params;

    const url = await Url.findOne({ shortCode: code, userId: req.userId });
    if (!url) return res.status(403).json({ error: 'Not authorized' });

    const data = await Analytics.aggregate([
      { $match: { shortCode: code } },
      {
        $group: {
          _id:    { $dateToString: { format: '%Y-%m-%d', date: '$timestamp' } },
          clicks: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/geo/:code', authMiddleware, async (req, res) => {
  try {
    const { code } = req.params;

    const url = await Url.findOne({ shortCode: code, userId: req.userId });
    if (!url) return res.status(403).json({ error: 'Not authorized' });

    const data = await Analytics.aggregate([
      { $match: { shortCode: code } },
      { $group: { _id: '$country', clicks: { $sum: 1 } } },
      { $sort: { clicks: -1 } },
      { $limit: 20 },
    ]);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/devices/:code', authMiddleware, async (req, res) => {
  try {
    const { code } = req.params;

    const url = await Url.findOne({ shortCode: code, userId: req.userId });
    if (!url) return res.status(403).json({ error: 'Not authorized' });

    const [byDevice, byBrowser, byOs] = await Promise.all([
      Analytics.aggregate([
        { $match: { shortCode: code } },
        { $group: { _id: '$device',  count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Analytics.aggregate([
        { $match: { shortCode: code } },
        { $group: { _id: '$browser', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
      Analytics.aggregate([
        { $match: { shortCode: code } },
        { $group: { _id: '$os',      count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 6 },
      ]),
    ]);
    res.json({ byDevice, byBrowser, byOs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;