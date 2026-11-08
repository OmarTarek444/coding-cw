const validatePlan = (req, res, next) => {
    const name = req.body.name;
    const months = req.body.months;

    if (typeof name !== 'string' || name.trim() === '') {
        return res.status(400).json({ error: 'name is required' });
    }

    if (name.trim().length > 50) {
        return res.status(400).json({ error: 'name must be 50 characters or less' });
    }

    if (!Number.isInteger(months) || months < 1 || months > 120) {
        return res.status(400).json({ error: 'months must be a whole number from 1 to 120' });
    }

    req.body.name = name.trim();

    next();
};

module.exports = validatePlan;