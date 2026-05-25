/**
 * CHEZUP — routes/contact.js
 * POST /api/contact
 * Validates and handles contact form submissions
 */

'use strict';

const express   = require('express');
const { body, validationResult } = require('express-validator');
const router    = express.Router();

/* ── Validation rules ── */
const validateContact = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 80 }).withMessage('Name must be 2–80 characters'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please enter a valid email address')
    .normalizeEmail(),

  body('phone')
    .optional({ checkFalsy: true })
    .isMobilePhone().withMessage('Please enter a valid phone number'),

  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 1000 }).withMessage('Message must be 10–1000 characters'),
];

/* ── POST /api/contact ── */
router.post('/', validateContact, async (req, res) => {
  // Check validation errors
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }

  const { name, email, phone, message } = req.body;

  try {
    /**
     * TODO: Replace the console.log below with your actual action:
     *
     * Option A — Save to MongoDB:
     *   const Contact = require('../models/Contact');
     *   await Contact.create({ name, email, phone, message });
     *
     * Option B — Send email via Nodemailer:
     *   await sendMail({ to: process.env.CONTACT_RECEIVER, subject: `New message from ${name}`, text: message });
     *
     * Option C — Both A and B
     */

    console.log(`📩 New contact message from ${name} <${email}>:`);
    console.log(`   Phone: ${phone || 'N/A'}`);
    console.log(`   Message: ${message}`);

    return res.status(200).json({
      success: true,
      message: 'Thank you! We received your message and will get back to you shortly.',
    });

  } catch (err) {
    console.error('[contact route error]', err);
    return res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again later.',
    });
  }
});

module.exports = router;
