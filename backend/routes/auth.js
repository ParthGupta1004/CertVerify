const express = require('express');
const router = express.Router();
const passport = require('passport');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/auth');
const User = require('../models/User');
const ALLOWED_SIGNUP_ROLES = ['student', 'verifier'];
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

// @route   GET /api/auth/google
router.get('/google', (req, res, next) => {
  const { role } = req.query;

  if (role === 'admin') {
    return res.status(403).json({ msg: 'Admin access not allowed' });
  }

  if (!ALLOWED_SIGNUP_ROLES.includes(role)) {
    return res.status(400).json({ msg: 'Please select a valid role' });
  }

  req.session.selectedRole = role;
  next();
}, passport.authenticate('google', { scope: ['profile', 'email'] }));

// @route   GET /api/auth/google/callback
router.get('/google/callback', 
  passport.authenticate('google', { session: false, failureRedirect: `${frontendUrl}/login` }),
  (req, res) => {
    const payload = { user: { id: req.user.id, role: req.user.role } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.redirect(`${frontendUrl}/login-success?token=${token}&role=${req.user.role}`);
  }
);

router.get('/me', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
