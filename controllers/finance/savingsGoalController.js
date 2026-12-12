const savingsGoalModel = require('../../models/finance/savingsGoalModel');

const addReached = (goal) => {
    goal.is_reached = Number(goal.remaining) <= 0;
    return goal;
};

const getGoals = async (req, res, next) => {
    try {
        const goals = await savingsGoalModel.getAllGoals(req.user.id);
        for (let i = 0; i < goals.length; i++) {
            addReached(goals[i]);
        }
        res.status(200).json(goals);
    } catch (error) {
        next(error);
    }
};

const getGoal = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid goal ID' });
        }

        const goal = await savingsGoalModel.getGoalById(id, req.user.id);
        if (!goal) {
            return res.status(404).json({ error: 'Goal not found' });
        }

        res.status(200).json(addReached(goal));
    } catch (error) {
        next(error);
    }
};

const createGoal = async (req, res, next) => {
    try {
        const name = req.body.name.trim();
        const targetAmount = req.body.target_amount;

        const newId = await savingsGoalModel.createGoal(req.user.id, name, targetAmount);
        const goal = await savingsGoalModel.getGoalById(newId, req.user.id);

        res.status(201).json(addReached(goal));
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'You already have a goal with this name' });
        }
        next(error);
    }
};

const updateGoal = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid goal ID' });
        }

        const goal = await savingsGoalModel.getGoalById(id, req.user.id);
        if (!goal) {
            return res.status(404).json({ error: 'Goal not found' });
        }

        if (req.body.target_amount < Number(goal.saved)) {
            return res.status(400).json({ error: 'target_amount cannot be less than what is already saved' });
        }

        await savingsGoalModel.updateGoal(id, req.user.id, req.body.name.trim(), req.body.target_amount);
        const updated = await savingsGoalModel.getGoalById(id, req.user.id);

        res.status(200).json(addReached(updated));
    } catch (error) {
        next(error);
    }
};

const deleteGoal = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid goal ID' });
        }

        const affectedRows = await savingsGoalModel.deleteGoal(id, req.user.id);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Goal not found' });
        }

        res.status(200).json({ message: 'Goal deleted successfully' });
    } catch (error) {
        next(error);
    }
};

const addContribution = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid goal ID' });
        }

        const goal = await savingsGoalModel.getGoalById(id, req.user.id);
        if (!goal) {
            return res.status(404).json({ error: 'Goal not found' });
        }

        if (req.body.amount > Number(goal.remaining)) {
            return res.status(400).json({ error: 'amount is more than what is left for this goal' });
        }

        await savingsGoalModel.addToSaved(id, req.user.id, req.body.amount);
        const updated = await savingsGoalModel.getGoalById(id, req.user.id);

        res.status(201).json(addReached(updated));
    } catch (error) {
        next(error);
    }
};

module.exports = { getGoals, getGoal, createGoal, updateGoal, deleteGoal, addContribution };