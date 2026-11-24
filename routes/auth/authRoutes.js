const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const validateSignup = require('../../middleware/auth/validateSignup');
const validateLogin = require('../../middleware/auth/validateLogin');
const authController = require('../../controllers/auth/authController');
const loginLimiter = require('../../middleware/auth/loginLimiter');

const router = express.Router();

router.post('/signup', validateSignup, authController.signUp);
router.post('/login', loginLimiter, validateLogin, authController.login);
router.post('/logout', verifyToken, authController.logout);

module.exports = router;