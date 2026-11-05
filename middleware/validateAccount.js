const validateAccount = (req, res, next) => {
    const name = req.body.name;
    const type = req.body.type;

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'name is required' });
    }

    if (name.trim().length > 100) {
        return res.status(400).json({ error: 'name must be 100 characters or less' });
    }

    if (type !== 'cash' && type !== 'bank' && type !== 'credit_card') {
        return res.status(400).json({ error: 'type must be "cash", "bank", or "credit_card"' });
    }

    if (req.body.opening_balance === undefined) {
        req.body.opening_balance = 0;
    }

    const openingBalance = req.body.opening_balance;
    if (typeof openingBalance !== 'number' || !Number.isFinite(openingBalance)) {
        return res.status(400).json({ error: 'opening_balance must be a number' });
    }

    if (openingBalance > 9999999999.99 || openingBalance < -9999999999.99) {
        return res.status(400).json({ error: 'opening_balance must be between -9999999999.99 and 9999999999.99' });
    }

    next();
};

module.exports = validateAccount;