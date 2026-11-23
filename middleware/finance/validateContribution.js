const validateContribution = (req, res, next) => {
    const amount = req.body.amount;

    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({ error: 'amount must be a number greater than 0' });
    }

    if (amount > 9999999999.99) {
        return res.status(400).json({ error: 'amount must be 9999999999.99 or less' });
    }

    next();
};

module.exports = validateContribution;