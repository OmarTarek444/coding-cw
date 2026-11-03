const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const validateBudget = require('../middleware/validateBudget');
const budgetController = require('../controllers/budgetController');

const router = express.Router();

router.use(verifyToken);

router.get('/', budgetController.getBudgets);
router.get('/:id', budgetController.getBudget);
router.post('/', validateBudget, budgetController.createBudget);
router.put('/:id', validateBudget, budgetController.updateBudget);
router.delete('/:id', budgetController.deleteBudget);

module.exports = router;