const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const validateTransaction = require('../../middleware/finance/validateTransaction');
const validateFilters = require('../../middleware/finance/validateFilters');
const transactionController = require('../../controllers/finance/transactionController');

const router = express.Router();

router.use(verifyToken);

router.get('/', validateFilters, transactionController.getTransactions);
router.get('/:id', transactionController.getTransaction);
router.post('/', validateTransaction, transactionController.createTransaction);
router.put('/:id', validateTransaction, transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;