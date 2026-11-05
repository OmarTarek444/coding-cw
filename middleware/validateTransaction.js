const validateTransaction = (req, res, next) => {
    const description = req.body.description;
    const amount = req.body.amount;
    const type = req.body.type;
    const date = req.body.transaction_date;
    const accountId = req.body.account_id;

    if (typeof description !== 'string' || description.trim() === '') {
        return res.status(400).json({ error: 'description is required' });
    }

    if (description.trim().length > 255) {
        return res.status(400).json({ error: 'description must be 255 characters or less' });
    }

    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({ error: 'amount must be a number greater than 0' });
    }

    if (amount > 9999999999.99) {
        return res.status(400).json({ error: 'amount must be 9999999999.99 or less' });
    }

    if (type !== 'income' && type !== 'expense' && type !== 'transfer') {
        return res.status(400).json({ error: 'type must be "income", "expense" or "transfer"' });
    }

    if (typeof date !== 'string' || date.length !== 10) {
        return res.status(400).json({ error: 'transaction_date must be written as YYYY-MM-DD' });
    }

    if (!Number.isInteger(accountId) || accountId <= 0) {
        return res.status(400).json({ error: 'account_id must be a positive whole number' });
    }

    if (req.body.category_id === undefined) {
        req.body.category_id = null;
    }
    if (req.body.to_account_id === undefined) {
        req.body.to_account_id = null;
    }
    if (req.body.notes === undefined) {
        req.body.notes = null;
    }

    const categoryId = req.body.category_id;
    const toAccountId = req.body.to_account_id;

    if (categoryId !== null && (!Number.isInteger(categoryId) || categoryId <= 0)) {
        return res.status(400).json({ error: 'category_id must be a positive whole number' });
    }

    if (req.body.notes !== null && typeof req.body.notes !== 'string') {
        return res.status(400).json({ error: 'notes must be text' });
    }

    if (req.body.notes !== null && req.body.notes.length > 1000) {
        return res.status(400).json({ error: 'notes must be 1000 characters or less' });
    }

    if (type === 'transfer') {
        if (!Number.isInteger(toAccountId) || toAccountId <= 0) {
            return res.status(400).json({ error: 'a transfer needs a to_account_id' });
        }
        if (toAccountId === accountId) {
            return res.status(400).json({ error: 'cannot transfer to the same account' });
        }
        if (categoryId !== null) {
            return res.status(400).json({ error: 'a transfer cannot have a category' });
        }
    } else {
        if (toAccountId !== null) {
            return res.status(400).json({ error: 'only transfers can have a to_account_id' });
        }
    }

    next();
};

module.exports = validateTransaction;
