const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'secret_jwt';

function generateToken(user) {
  // sub = user id, include role and email in payload if needed
  const payload = {
    sub: user._id,
    email: user.email,
    role: user.role
  };
  const options = { expiresIn: '1h' };
  return jwt.sign(payload, JWT_SECRET, options);
}

module.exports = { generateToken };
