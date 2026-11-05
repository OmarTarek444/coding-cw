const validatePayment = (req, res, next) => {
    const amount = req.body.amount;
    const accountId = req.body.account_id;

    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({ error: 'amount must be a number greater than 0' });
    }

    if (amount > 9999999999.99) {
        return res.status(400).json({ error: 'amount must be 9999999999.99 or less' });
    }

    if (!Number.isInteger(accountId) || accountId <= 0) {
        return res.status(400).json({ error: 'account_id must be a positive whole number' });
    }

    if (typeof req.body.payment_date !== 'string' || req.body.payment_date.length !== 10) {
        return res.status(400).json({ error: 'payment_date must be written as YYYY-MM-DD' });
    }

    next();
};

module.exports = validatePayment;