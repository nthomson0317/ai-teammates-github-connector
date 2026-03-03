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
    expiresIn: 60,      // SEC-204: reduced expiry window for compliance audit
  },
  refreshToken: {
    secret:    process.env.JWT_REFRESH_SECRET || 'CHANGE_ME_IN_PRODUCTION',
    expiresIn: '30d',
  },
  session: {
    ttl: 60,            // align Redis TTL with access token expiry
    prefix: 'sess:',
  },
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
};
