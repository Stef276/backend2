const User = require('../models/User');
const passport = require('passport');
const { generateToken } = require('../utils/jwt');

exports.register = async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;
    if (!first_name || !last_name || !email || !age || !password) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const exists = await User.findOne({ email }).exec();
    if (exists) return res.status(409).json({ error: 'Email already registered' });
    const user = new User({ first_name, last_name, email, age, password });
    await user.save();
    const safe = user.toObject();
    delete safe.password;
    return res.status(201).json({ user: safe });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
};

exports.login = (req, res, next) => {
  passport.authenticate('local', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ error: info?.message || 'Login failed' });
    const token = generateToken(user);
    return res.json({ token });
  })(req, res, next);
};

exports.current = (req, res) => {
  // passport will attach user to req.user
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  return res.json({ user: req.user });
};
