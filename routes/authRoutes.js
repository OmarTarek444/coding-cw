const express = require('express');
const validateSignup = require('../middleware/validateSignup');
const authController = require('../controllers/authController');
const verifyToken = require('../middleware/verifyToken');


const router = express.Router();

router.post('/signup', validateSignup, authController.signUp);
router.post('/login', authController.login);
router.post('/logout', verifyToken, authController.logout);



module.exports = router;