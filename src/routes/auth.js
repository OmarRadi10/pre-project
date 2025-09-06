const express = require('express');
const router = express.Router();

// Import controllers
const registerController = require('../controllers/auth/post-regiser-password');
const loginStartController = require('../controllers/auth/post-login');
const loginVerifyController = require('../controllers/auth/post-otp');
const forgotPasswordController = require('../controllers/auth/post-forget-password');
const resetPasswordController = require('../controllers/auth/post-password');
const logoutController = require('../controllers/auth/logout');

// Auth routes
router.post('/register', registerController);
router.post('/login/start', loginStartController);
router.post('/login/verify', loginVerifyController);
router.post('/forgot-password', forgotPasswordController);
router.post('/reset-password', resetPasswordController);
router.delete('/logout', logoutController);

module.exports = router;