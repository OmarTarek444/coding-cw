const validatePurchase = (req, res, next) => {
    const listingId = req.body.listing_id;
    const planId = req.body.plan_id;
    const accountId = req.body.account_id;

    if (!Number.isInteger(listingId) || listingId <= 0) {
        return res.status(400).json({ error: 'listing_id must be a positive whole number' });
    }

    if (!Number.isInteger(planId) || planId <= 0) {
        return res.status(400).json({ error: 'plan_id must be a positive whole number' });
    }

    if (!Number.isInteger(accountId) || accountId <= 0) {
        return res.status(400).json({ error: 'account_id must be a positive whole number' });
    }

    next();
};

module.exports = validatePurchase;