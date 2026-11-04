const transactionModel = require('../models/transactionModel');

const findItem = (list, label) => {
    for (let i = 0; i < list.length; i++) {
        if (list[i].label === label) {
            return list[i];
        }
    }
    return null;
};

const getReport = async (req, res, next) => {
    try {
        const rows = await transactionModel.getReportRows(req.user.id, req.query.from, req.query.to);

        let incomeCents = 0;
        let expenseCents = 0;
        const byMonth = [];
        const byCategory = [];

        for (let i = 0; i < rows.length; i++) {
            const cents = Number(rows[i].amount_cents);

            let month = findItem(byMonth, rows[i].month);
            if (month === null) {
                month = { label: rows[i].month, income: 0, expenses: 0 };
                byMonth.push(month);
            }

            if (rows[i].type === 'income') {
                incomeCents = incomeCents + cents;
                month.income = month.income + cents;
            } else {
                expenseCents = expenseCents + cents;
                month.expenses = month.expenses + cents;

                let name = rows[i].category_name;
                if (name === null) {
                    name = 'Uncategorised';
                }

                let category = findItem(byCategory, name);
                if (category === null) {
                    category = { label: name, total: 0 };
                    byCategory.push(category);
                }
                category.total = category.total + cents;
            }
        }

        for (let i = 0; i < byMonth.length; i++) {
            byMonth[i].income = byMonth[i].income / 100;
            byMonth[i].expenses = byMonth[i].expenses / 100;
        }

        for (let i = 0; i < byCategory.length; i++) {
            byCategory[i].total = byCategory[i].total / 100;
        }

        res.status(200).json({
            total_income: incomeCents / 100,
            total_expenses: expenseCents / 100,
            net: (incomeCents - expenseCents) / 100,
            by_month: byMonth,
            by_category: byCategory
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getReport };