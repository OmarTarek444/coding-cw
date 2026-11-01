const express = require('express');
const validateSignup = require('../middleware/validateSignup');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/signup', validateSignup, authController.signUp);
router.post('/login', authController.login);




module.exports = router;