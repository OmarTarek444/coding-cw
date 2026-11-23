const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const requireRole = require('../../middleware/auth/requireRole');
const validatePurchase = require('../../middleware/marketplace/validatePurchase');
const validatePurchasePayment = require('../../middleware/marketplace/validatePurchasePayment');
const purchaseController = require('../../controllers/marketplace/purchaseController');

const router = express.Router();

router.use(verifyToken);

router.get('/', purchaseController.getPurchases);
router.get('/sales', requireRole('seller'), purchaseController.getSales);
router.get('/:id', purchaseController.getPurchase);
router.post('/', validatePurchase, purchaseController.createPurchase);
router.post('/:id/payments', validatePurchasePayment, purchaseController.payPurchase);

module.exports = router;