const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const validateGoal = require('../middleware/validateGoal');
const validateContribution = require('../middleware/validateContribution');
const savingsGoalController = require('../controllers/savingsGoalController');

const router = express.Router();

router.use(verifyToken);

router.get('/', savingsGoalController.getGoals);
router.get('/:id', savingsGoalController.getGoal);
router.post('/', validateGoal, savingsGoalController.createGoal);
router.put('/:id', validateGoal, savingsGoalController.updateGoal);
router.delete('/:id', savingsGoalController.deleteGoal);
router.post('/:id/contributions', validateContribution, savingsGoalController.addContribution);

module.exports = router;