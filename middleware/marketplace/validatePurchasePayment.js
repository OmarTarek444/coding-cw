const validatePurchasePayment = (req, res, next) => {
    const paymentDate = req.body.payment_date;

    if (typeof paymentDate !== 'string' || paymentDate.length !== 10) {
        return res.status(400).json({ error: 'payment_date must be written as YYYY-MM-DD' });
    }

    next();
};

module.exports = validatePurchasePayment;