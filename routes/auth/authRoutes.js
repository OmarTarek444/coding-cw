const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const validateSignup = require('../middleware/validateSignup');
const validateLogin = require('../middleware/validateLogin');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/signup', validateSignup, authController.signUp);
router.post('/login', validateLogin, authController.login);
router.post('/logout', verifyToken, authController.logout);

module.exports = router;