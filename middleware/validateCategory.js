const validateCategory = (req, res, next) => {
    const name = req.body.name;
    const type = req.body.type;

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'name is required' });
    }

    if (name.trim().length > 50) {
        return res.status(400).json({ error: 'name must be 50 characters or less' });
    }

    if (type !== 'income' && type !== 'expense') {
        return res.status(400).json({ error: 'type must be either "income" or "expense"' });
    }

    next();
};

module.exports = validateCategory;