const transactionModel = require('../../models/finance/transactionModel');

const getReport = async (req, res, next) => {
    try {
        const rows = await transactionModel.getExpenseRows(req.user.id, req.query.from, req.query.to);
        let expenseCents = 0;

        for (let i = 0; i < rows.length; i++) {
            expenseCents = expenseCents + Number(rows[i].amount_cents);
        }

        res.status(200).json({ total_expenses: expenseCents / 100 });
    } catch (error) {
        next(error);
    }
};

module.exports = { getReport };