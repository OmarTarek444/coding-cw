const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const validateMoneyRequest = require('../middleware/validateMoneyRequest');
const validatePayment = require('../middleware/validatePayment');
const moneyRequestController = require('../controllers/moneyRequestController');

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