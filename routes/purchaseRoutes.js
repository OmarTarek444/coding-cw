const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const requireRole = require('../middleware/requireRole');
const validatePurchase = require('../middleware/validatePurchase');
const validatePurchasePayment = require('../middleware/validatePurchasePayment');
const purchaseController = require('../controllers/purchaseController');

const router = express.Router();

router.use(verifyToken);

router.get('/', purchaseController.getPurchases);
router.get('/sales', requireRole('seller'), purchaseController.getSales);
router.post('/check', validatePurchase, purchaseController.checkAfford);
router.get('/:id', purchaseController.getPurchase);
router.post('/', validatePurchase, purchaseController.createPurchase);
router.post('/:id/payments', validatePurchasePayment, purchaseController.payPurchase);

module.exports = router;