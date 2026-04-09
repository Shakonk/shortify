import express from 'express';
import { shortenLimiter } from '../middleware/rateLimiter.js';
import { validateUrl }    from '../middleware/validateUrl.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { createShortUrl } from '../services/shortener.js';

const router = express.Router();

router.post('/', shortenLimiter, authMiddleware, validateUrl, async (req, res) => {
  try {
    const { url, alias, expiresAt } = req.validatedBody;
    const doc = await createShortUrl(url, {
      alias,
      expiresAt,
      userId:    req.userId,
      userEmail: req.userEmail,
    });
    return res.status(201).json({
      shortCode:   doc.shortCode,
      originalUrl: doc.originalUrl,
      shortUrl:    `${process.env.CLIENT_URL}/${doc.shortCode}`,
      expiresAt:   doc.expiresAt,
      createdAt:   doc.createdAt,
    });
  } catch (err) {
    return res.status(err.status || 500).json({ error: err.message });
  }
});

export default router;