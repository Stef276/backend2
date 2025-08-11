const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { ExtractJwt, Strategy: JwtStrategy } = require('passport-jwt');
const User = require('../models/User');
const dotenv = require('dotenv');
dotenv.config();
const JWT_SECRET = process.env.JWT_SECRET || 'secret_jwt';

// Local strategy for login (email + password)
passport.use('local', new LocalStrategy({
  usernameField: 'email',
  passwordField: 'password',
  session: false
}, async (email, password, done) => {
  try {
    const user = await User.findOne({ email }).exec();
    if (!user) return done(null, false, { message: 'User not found' });
    if (!user.isValidPassword(password)) return done(null, false, { message: 'Invalid password' });
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

// JWT strategy (named 'jwt')
const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: JWT_SECRET
};
passport.use('jwt', new JwtStrategy(opts, async (payload, done) => {
  try {
    const user = await User.findById(payload.sub).select('-password').exec();
    if (!user) return done(null, false, { message: 'Token user not found' });
    return done(null, user);
  } catch (err) {
    return done(err, false);
  }
}));

// A named strategy 'current' as requested by consigna (works same as 'jwt' but named 'current')
passport.use('current', new JwtStrategy(opts, async (payload, done) => {
  try {
    const user = await User.findById(payload.sub).select('-password').exec();
    if (!user) return done(null, false, { message: 'Token user not found' });
    return done(null, user);
  } catch (err) {
    return done(err, false);
  }
}));
