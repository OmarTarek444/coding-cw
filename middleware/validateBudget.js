const validateBudget = (req, res, next) => {
    const categoryId = req.body.category_id;
    const amount = req.body.amount;
    const startDate = req.body.start_date;
    const endDate = req.body.end_date;

    if (!Number.isInteger(categoryId) || categoryId <= 0) {
        return res.status(400).json({ error: 'category_id must be a positive whole number' });
    }

    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({ error: 'amount must be a number greater than 0' });
    }

    if (amount > 9999999999.99) {
        return res.status(400).json({ error: 'amount must be 9999999999.99 or less' });
    }

    if (typeof startDate !== 'string' || startDate.length !== 10) {
        return res.status(400).json({ error: 'start_date must be written as YYYY-MM-DD' });
    }

    if (typeof endDate !== 'string' || endDate.length !== 10) {
        return res.status(400).json({ error: 'end_date must be written as YYYY-MM-DD' });
    }

    if (endDate < startDate) {
        return res.status(400).json({ error: 'end_date cannot be before start_date' });
    }

    next();
};

module.exports = validateBudget;