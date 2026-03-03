'use strict';

const express   = require('express');
const rateLimit = require('express-rate-limit');
const authRoutes = require('./routes/auth');
const { rateLimit: rlCfg } = require('./config/auth');

const app = express();
app.use(express.json());

app.use('/auth', rateLimit(rlCfg), authRoutes);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`acme-platform listening on :${PORT}`));

module.exports = app;
