const budgetModel = require('../models/budgetModel');
const categoryModel = require('../models/categoryModel');
const transactionModel = require('../models/transactionModel');

const addSpending = async (budget, userID) => {
    const expenses = await transactionModel.getCategorySpending(userID, budget.category_id, budget.start_date, budget.end_date);
    let spentCents = 0;

    for (let i = 0; i < expenses.length; i++) {
        spentCents = spentCents + Number(expenses[i].amount_cents);
    }

    const limitCents = Number(budget.amount_cents);
    budget.spent = spentCents / 100;
    budget.remaining = (limitCents - spentCents) / 100;
    budget.is_over = spentCents > limitCents;
    return budget;
};

const checkCategory = async (categoryId, userID) => {
    const category = await categoryModel.getCategoryById(categoryId);
    if (!category || (category.user_id !== null && category.user_id !== userID)) {
        return { status: 404, error: 'Category not found' };
    }

    if (category.type !== 'expense') {
        return { status: 400, error: 'A budget needs an expense category' };
    }

    return null;
};

const buildBudget = (body) => {
    return {
        categoryId: body.category_id,
        amount: body.amount,
        startDate: body.start_date,
        endDate: body.end_date
    };
};

const getBudgets = async (req, res, next) => {
    try {
        const budgets = await budgetModel.getAllBudgets(req.user.id);
        for (let i = 0; i < budgets.length; i++) {
            await addSpending(budgets[i], req.user.id);
        }
        res.status(200).json(budgets);
    } catch (error) {
        next(error);
    }
};

const getBudget = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid budget ID' });
        }

        const budget = await budgetModel.getBudgetById(id, req.user.id);
        if (!budget) {
            return res.status(404).json({ error: 'Budget not found' });
        }

        await addSpending(budget, req.user.id);
        res.status(200).json(budget);
    } catch (error) {
        next(error);
    }
};

const createBudget = async (req, res, next) => {
    try {
        const problem = await checkCategory(req.body.category_id, req.user.id);
        if (problem) {
            return res.status(problem.status).json({ error: problem.error });
        }

        const newId = await budgetModel.createBudget(req.user.id, buildBudget(req.body));
        const budget = await budgetModel.getBudgetById(newId, req.user.id);

        await addSpending(budget, req.user.id);
        res.status(201).json(budget);
    } catch (error) {
        if (error.code === 'ER_TRUNCATED_WRONG_VALUE') {
            return res.status(400).json({ error: 'start_date or end_date is not a real date' });
        }
        next(error);
    }
};

const updateBudget = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid budget ID' });
        }

        const problem = await checkCategory(req.body.category_id, req.user.id);
        if (problem) {
            return res.status(problem.status).json({ error: problem.error });
        }

        const affectedRows = await budgetModel.updateBudget(id, req.user.id, buildBudget(req.body));
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Budget not found' });
        }

        const budget = await budgetModel.getBudgetById(id, req.user.id);
        await addSpending(budget, req.user.id);
        res.status(200).json(budget);
    } catch (error) {
        if (error.code === 'ER_TRUNCATED_WRONG_VALUE') {
            return res.status(400).json({ error: 'start_date or end_date is not a real date' });
        }
        next(error);
    }
};

const deleteBudget = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid budget ID' });
        }

        const affectedRows = await budgetModel.deleteBudget(id, req.user.id);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Budget not found' });
        }

        res.status(200).json({ message: 'Budget deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getBudgets, getBudget, createBudget, updateBudget, deleteBudget };