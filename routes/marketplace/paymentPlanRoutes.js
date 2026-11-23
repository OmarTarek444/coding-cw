const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const paymentPlanController = require('../../controllers/marketplace/paymentPlanController');

const router = express.Router();

router.use(verifyToken);

router.get('/', paymentPlanController.getActivePlans);

module.exports = router;