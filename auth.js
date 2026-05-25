/**
 * CHEZUP — routes/auth.js
 * POST /api/auth/login   — Login and receive JWT
 * GET  /api/auth/me      — Get current user info (protected)
 */

'use strict';

const express = require('express');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const router  = express.Router();

/* ── Simple in-memory admin user (replace with DB in production) ── */
// In production: fetch user from MongoDB, compare hashed password, etc.
const ADMIN_USER = {
  id: 1,
  name: 'Chezup Admin',
  email: process.env.ADMIN_EMAIL || 'admin@chezup.pk',
  // bcrypt hash of "chezup_admin_2025" — replace with your own hash
  passwordHash: '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
  role: 'admin',
};

/* ── Middleware: verify JWT ── */
function protect(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized. Token missing.' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
}

/* ── POST /api/auth/login ── */
router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('Valid email required').normalizeEmail(),
    body('password').notEmpty().withMessage('Password required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ success: false, errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      // Find user (replace with DB lookup in production)
      if (email !== ADMIN_USER.email) {
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }

      // Compare password
      const isMatch = await bcrypt.compare(password, ADMIN_USER.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ success: false, message: 'Invalid credentials.' });
      }

      // Sign JWT
      const token = jwt.sign(
        { id: ADMIN_USER.id, email: ADMIN_USER.email, role: ADMIN_USER.role },
        process.env.JWT_SECRET || 'fallback_secret',
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      return res.status(200).json({
        success: true,
        token,
        user: { id: ADMIN_USER.id, name: ADMIN_USER.name, email: ADMIN_USER.email, role: ADMIN_USER.role },
      });

    } catch (err) {
      console.error('[auth/login error]', err);
      return res.status(500).json({ success: false, message: 'Server error.' });
    }
  }
);

/* ── GET /api/auth/me (protected) ── */
router.get('/me', protect, (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = router;
