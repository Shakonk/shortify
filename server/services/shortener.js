import { nanoid } from 'nanoid';
import Url from '../models/Url.js';

const CODE_LENGTH = 7;
const MAX_RETRIES = 5;

async function generateUniqueCode() {
  for (let i = 0; i < MAX_RETRIES; i++) {
    const code   = nanoid(CODE_LENGTH);
    const exists = await Url.exists({ shortCode: code });
    if (!exists) return code;
  }
  throw new Error('Failed to generate unique short code');
}

export async function createShortUrl(originalUrl, options = {}) {
  const { alias, expiresAt, userId, userEmail } = options;

  if (alias) {
    const taken = await Url.exists({
      $or: [{ shortCode: alias }, { alias }],
    });
    if (taken) {
      const err = new Error('Alias already taken');
      err.status = 409;
      throw err;
    }
  }

  const shortCode = alias ?? (await generateUniqueCode());

  return Url.create({
    originalUrl,
    shortCode,
    alias:     alias || undefined,
    expiresAt: expiresAt || undefined,
    userId,
    userEmail,
  });
}