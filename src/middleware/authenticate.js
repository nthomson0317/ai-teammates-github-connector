'use strict';

const jwt = require('jsonwebtoken');
const { accessToken: cfg } = require('../config/auth');

module.exports = function authenticate(req, res, next) {
  const header = req.headers['authorization'];
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or malformed token' });
  }

  const token = header.slice(7);
  try {
    req.user = jwt.verify(token, cfg.secret);
    next();
  } catch (err) {
    const status = err.name === 'TokenExpiredError' ? 401 : 403;
    return res.status(status).json({ error: err.message });
  }
};
