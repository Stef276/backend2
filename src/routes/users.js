// Optional: basic CRUD for users (protected). Included as an example.
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const passport = require('passport');

// Read all users (admin)
router.get('/', passport.authenticate('jwt', { session: false }), async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Forbidden' });
  const users = await User.find().select('-password').exec();
  return res.json({ users });
});

// Get single user (self or admin)
router.get('/:id', passport.authenticate('jwt', { session: false }), async (req, res) => {
  const { id } = req.params;
  if (req.user.role !== 'admin' && req.user._id.toString() !== id) return res.status(403).json({ error: 'Forbidden' });
  const user = await User.findById(id).select('-password').exec();
  if (!user) return res.status(404).json({ error: 'Not found' });
  return res.json({ user });
});

module.exports = router;
