const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const validateTransaction = require('../middleware/validateTransaction');
const validateFilters = require('../middleware/validateFilters');
const transactionController = require('../controllers/transactionController');

const router = express.Router();

router.use(verifyToken);

router.get('/', validateFilters, transactionController.getTransactions);
router.get('/:id', transactionController.getTransaction);
router.post('/', validateTransaction, transactionController.createTransaction);
router.put('/:id', validateTransaction, transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;