const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateMoneyRequest = (req, res, next) => {
    const email = req.body.to_email;
    const amount = req.body.amount;
    const reason = req.body.reason;
    const accountId = req.body.account_id;

    if (typeof email !== 'string' || !emailRegex.test(email.trim())) {
        return res.status(400).json({ error: 'to_email must be a valid email' });
    }

    if (email.trim().length > 255) {
        return res.status(400).json({ error: 'to_email must be 255 characters or less' });
    }

    if (typeof amount !== 'number' || !Number.isFinite(amount) || amount <= 0) {
        return res.status(400).json({ error: 'amount must be a number greater than 0' });
    }

    if (amount > 9999999999.99) {
        return res.status(400).json({ error: 'amount must be 9999999999.99 or less' });
    }

    if (typeof reason !== 'string' || reason.trim() === '') {
        return res.status(400).json({ error: 'reason is required' });
    }

    if (reason.trim().length > 255) {
        return res.status(400).json({ error: 'reason must be 255 characters or less' });
    }

    if (!Number.isInteger(accountId) || accountId <= 0) {
        return res.status(400).json({ error: 'account_id must be a positive whole number' });
    }

    if (req.body.category_id === undefined) {
        req.body.category_id = null;
    }
    if (req.body.due_date === undefined) {
        req.body.due_date = null;
    }

    const categoryId = req.body.category_id;
    const dueDate = req.body.due_date;

    if (categoryId !== null && (!Number.isInteger(categoryId) || categoryId <= 0)) {
        return res.status(400).json({ error: 'category_id must be a positive whole number' });
    }

    if (dueDate !== null && (typeof dueDate !== 'string' || dueDate.length !== 10)) {
        return res.status(400).json({ error: 'due_date must be written as YYYY-MM-DD' });
    }

    req.body.to_email = email.trim().toLowerCase();

    next();
};

module.exports = validateMoneyRequest;