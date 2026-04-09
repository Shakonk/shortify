import useragent from 'useragent';
import crypto from 'crypto';
import Analytics from '../models/Analytics.js';

async function resolveGeo(ip) {
  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?fields=country,regionName,city,lat,lon`);
    return res.ok ? res.json() : {};
  } catch {
    return {};
  }
}

function hashIp(ip) {
  return crypto
    .createHash('sha256')
    .update(ip + process.env.IP_SALT)
    .digest('hex')
    .slice(0, 16);
}

export async function captureClick(shortCode, req) {
  const rawIp =
    req.headers['x-forwarded-for']?.split(',')[0].trim() ??
    req.socket.remoteAddress;

  const ua  = useragent.parse(req.headers['user-agent']);
  const geo = await resolveGeo(rawIp);

  await Analytics.create({
    shortCode,
    ip:       hashIp(rawIp),
    country:  geo.country,
    region:   geo.regionName,
    city:     geo.city,
    lat:      geo.lat,
    lon:      geo.lon,
    browser:  `${ua.family} ${ua.major}`,
    os:       `${ua.os.family} ${ua.os.major}`,
    device:   ua.device.family,
    isMobile: ua.device.family !== 'Other',
    referer:  req.headers['referer'] || null,
    language: req.headers['accept-language']?.split(',')[0] || null,
  });
}