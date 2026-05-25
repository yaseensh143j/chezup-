/**
 * CHEZUP — server.js
 * Node.js + Express Backend
 * Handles: static files, API routes, auth, contact form
 */

'use strict';

const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const rateLimit  = require('express-rate-limit');
const path       = require('path');
require('dotenv').config();

const contactRoute = require('./routes/contact');
const authRoute    = require('./routes/auth');

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── Security middleware ── */
app.use(helmet({ contentSecurityPolicy: false })); // CSP off for CDN fonts
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));

/* ── Body parsers ── */
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

/* ── Rate limiting ── */
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,                  // max 100 requests per window
  message: { error: 'Too many requests. Please try again later.' },
});
app.use('/api/', limiter);

/* ── Serve static frontend files ── */
app.use(express.static(path.join(__dirname)));

/* ── API Routes ── */
app.use('/api/contact', contactRoute);
app.use('/api/auth',    authRoute);

/* ── Health check ── */
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', app: 'Chezup', timestamp: new Date().toISOString() });
});

/* ── Catch-all: serve index.html for SPA routing ── */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

/* ── Global error handler ── */
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

/* ── Start server ── */
app.listen(PORT, () => {
  console.log(`🍔 Chezup server running → http://localhost:${PORT}`);
});

module.exports = app;
