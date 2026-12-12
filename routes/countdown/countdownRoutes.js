const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const countdownController = require('../../controllers/countdown/countdownController');

const router = express.Router();

router.use(verifyToken);

router.get('/', countdownController.getCountdown);

module.exports = router;