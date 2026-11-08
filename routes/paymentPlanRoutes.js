const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const paymentPlanController = require('../controllers/paymentPlanController');

const router = express.Router();

router.use(verifyToken);

router.get('/', paymentPlanController.getActivePlans);

module.exports = router;