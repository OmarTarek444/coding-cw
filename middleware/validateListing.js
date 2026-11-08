const validateListing = (req, res, next) => {
    const title = req.body.title;
    const price = req.body.price;
    const accountId = req.body.account_id;
    const planIds = req.body.plan_ids;

    if (typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ error: 'title is required' });
    }

    if (title.trim().length > 100) {
        return res.status(400).json({ error: 'title must be 100 characters or less' });
    }

    if (req.body.description === undefined) {
        req.body.description = null;
    }

    const description = req.body.description;
    if (description !== null && typeof description !== 'string') {
        return res.status(400).json({ error: 'description must be text' });
    }

    if (description !== null && description.length > 1000) {
        return res.status(400).json({ error: 'description must be 1000 characters or less' });
    }

    if (typeof price !== 'number' || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({ error: 'price must be a number greater than 0' });
    }

    if (price > 9999999999.99) {
        return res.status(400).json({ error: 'price must be 9999999999.99 or less' });
    }

    if (!Number.isInteger(accountId) || accountId <= 0) {
        return res.status(400).json({ error: 'account_id must be a positive whole number' });
    }

    if (!Array.isArray(planIds) || planIds.length < 1 || planIds.length > 2) {
        return res.status(400).json({ error: 'plan_ids must be a list of 1 or 2 plan IDs' });
    }

    for (let i = 0; i < planIds.length; i++) {
        if (!Number.isInteger(planIds[i]) || planIds[i] <= 0) {
            return res.status(400).json({ error: 'Each plan ID must be a positive whole number' });
        }
    }

    if (planIds.length === 2 && planIds[0] === planIds[1]) {
        return res.status(400).json({ error: 'Choose two different plans' });
    }

    req.body.title = title.trim();

    next();
};

module.exports = validateListing;