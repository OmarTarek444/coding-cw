const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const validateMoneyRequest = require('../../middleware/moneyRequests/validateMoneyRequest');
const validatePayment = require('../../middleware/moneyRequests/validatePayment');
const moneyRequestController = require('../../controllers/moneyRequests/moneyRequestController');

const router = express.Router();

router.use(verifyToken);

router.get('/', moneyRequestController.getRequests);
router.get('/:id', moneyRequestController.getRequest);
router.post('/', validateMoneyRequest, moneyRequestController.createRequest);
router.put('/:id/accept', moneyRequestController.acceptRequest);
router.put('/:id/decline', moneyRequestController.declineRequest);
router.put('/:id/cancel', moneyRequestController.cancelRequest);
router.post('/:id/payments', validatePayment, moneyRequestController.payRequest);

module.exports = router;