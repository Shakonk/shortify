import { z } from 'zod';

const schema = z.object({
  url: z.string().min(1).max(2048),
  alias: z.string().min(3).max(50).regex(/^[a-zA-Z0-9_-]+$/).optional(),
  expiresAt: z.string().datetime().optional(),
});

const ALLOWED_PROTOCOLS = new Set(['http:', 'https:']);
const PRIVATE_RANGES = [
  /^127\./,
  /^10\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^169\.254\./,
  /^::1$/,
  /^localhost$/i,
];

export function validateUrl(req, res, next) {
  try {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({ error: 'Invalid input' });
    }

    let parsed;
    try {
      parsed = new URL(result.data.url);
    } catch {
      return res.status(422).json({ error: 'Malformed URL' });
    }

    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return res.status(422).json({ error: `Protocol not allowed: ${parsed.protocol}` });
    }

    const hostname = parsed.hostname;
    if (PRIVATE_RANGES.some((r) => r.test(hostname))) {
      return res.status(422).json({ error: 'Private network targets are not allowed' });
    }

    req.validatedBody = result.data;
    return next();
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}