const validateGoal = (req, res, next) => {
    const name = req.body.name;
    const targetAmount = req.body.target_amount;

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'name is required' });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({ error: 'name must be 100 characters or less' });
    }

    if (typeof targetAmount !== 'number' || !Number.isFinite(targetAmount) || targetAmount <= 0) {
        return res.status(400).json({ error: 'target_amount must be a number greater than 0' });
    }

    if (targetAmount > 9999999999.99) {
        return res.status(400).json({ error: 'target_amount must be 9999999999.99 or less' });
    }

    next();
};

module.exports = validateGoal;