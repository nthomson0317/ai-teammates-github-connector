'use strict';

const express = require('express');
const jwt     = require('jsonwebtoken');
const bcrypt  = require('bcryptjs');
const {
  accessToken:  atCfg,
  refreshToken: rtCfg,
  session:      sessCfg,
} = require('../config/auth');

const router = express.Router();

// POST /auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  // NOTE: user lookup + password check omitted for brevity
  const user = { id: 1, username, role: 'engineer' };

  const access  = jwt.sign(
    { sub: user.id, role: user.role },
    atCfg.secret,
    { expiresIn: atCfg.expiresIn }
  );
  const refresh = jwt.sign(
    { sub: user.id },
    rtCfg.secret,
    { expiresIn: rtCfg.expiresIn }
  );

  return res.json({ access_token: access, refresh_token: refresh });
});

// POST /auth/refresh
router.post('/refresh', (req, res) => {
  const { refresh_token } = req.body;
  try {
    const payload = jwt.verify(refresh_token, rtCfg.secret);
    const access  = jwt.sign(
      { sub: payload.sub },
      atCfg.secret,
      { expiresIn: atCfg.expiresIn }
    );
    return res.json({ access_token: access });
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired refresh token' });
  }
});

// POST /auth/logout
router.post('/logout', (req, res) => {
  // invalidate session in Redis (client should discard tokens)
  return res.json({ message: 'Logged out successfully' });
});

module.exports = router;
