const validateFilters = (req, res, next) => {
    const type = req.query.type;
    if (type !== undefined && type !== 'income' && type !== 'expense' && type !== 'transfer') {
        return res.status(400).json({ error: 'type must be "income", "expense", or "transfer"' });
    }

    const accountId = req.query.account_id;
    if (accountId !== undefined && (!Number.isInteger(Number(accountId)) || Number(accountId) <= 0)) {
        return res.status(400).json({ error: 'account_id must be a positive whole number' });
    }

    const categoryId = req.query.category_id;
    if (categoryId !== undefined && (!Number.isInteger(Number(categoryId)) || Number(categoryId) <= 0)) {
        return res.status(400).json({ error: 'category_id must be a positive whole number' });
    }

    const from = req.query.from;
    if (from !== undefined && (typeof from !== 'string' || from.length !== 10)) {
        return res.status(400).json({ error: 'from must be a date like 2026-11-01' });
    }

    const to = req.query.to;
    if (to !== undefined && (typeof to !== 'string' || to.length !== 10)) {
        return res.status(400).json({ error: 'to must be a date like 2026-11-30' });
    }

    if (from !== undefined && to !== undefined && to < from) {
        return res.status(400).json({ error: 'to cannot be before from' });
    }

    next();
};

module.exports = validateFilters;