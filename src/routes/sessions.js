const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const passport = require('passport');

// register
router.post('/register', authController.register);

// login
router.post('/login', authController.login);

// current - uses the named 'current' strategy (JWT)
router.get('/current', passport.authenticate('current', { session: false, failWithError: true }), authController.current);

module.exports = router;
