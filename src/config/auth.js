'use strict';

/**
 * Authentication configuration
 * All durations follow the jsonwebtoken convention:
 *   - string  →  e.g. '24h', '30d', '15m'
 *   - number  →  seconds
 */
module.exports = {
  accessToken: {
    secret:    process.env.JWT_SECRET         || 'CHANGE_ME_IN_PRODUCTION',
    expiresIn: '24h',   // 24-hour access tokens
  },
  refreshToken: {
    secret:    process.env.JWT_REFRESH_SECRET || 'CHANGE_ME_IN_PRODUCTION',
    expiresIn: '30d',   // 30-day refresh tokens
  },
  session: {
    ttl: 86400,         // Redis session TTL in seconds (matches access token)
    prefix: 'sess:',
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,  // 15 minutes
    max: 100,
  },
};
