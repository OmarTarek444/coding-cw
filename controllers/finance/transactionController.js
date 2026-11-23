const transactionModel = require('../../models/finance/transactionModel');
const accountModel = require('../../models/finance/accountModel');
const categoryModel = require('../../models/finance/categoryModel');

const checkOwnership = async (body, userId) => {
    const account = await accountModel.getAccountById(body.account_id, userId);
    if (!account) {
        return 'Account not found';
    }

    if (body.to_account_id !== null) {
        const toAccount = await accountModel.getAccountById(body.to_account_id, userId);
        if (!toAccount) {
            return 'Destination account not found';
        }
    }

    if (body.category_id !== null) {
        const category = await categoryModel.getCategoryById(body.category_id);
        if (!category || (category.user_id !== null && category.user_id !== userId)) {
            return 'Category not found';
        }
    }

    return null;
};

const buildTransaction = (body) => {
    return {
        accountId: body.account_id,
        categoryId: body.category_id,
        toAccountId: body.to_account_id,
        description: body.description.trim(),
        amount: body.amount,
        type: body.type,
        date: body.transaction_date,
        notes: body.notes
    };
};

const getTransactions = async (req, res, next) => {
    try {
        const filters = {
            type: req.query.type,
            accountId: req.query.account_id,
            categoryId: req.query.category_id,
            from: req.query.from,
            to: req.query.to
        };

        const transactions = await transactionModel.getAllTransactions(req.user.id, filters);
        res.status(200).json(transactions);
    } catch (error) {
        next(error);
    }
};

const getTransaction = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid transaction ID' });
        }

        const transaction = await transactionModel.getTransactionById(id, req.user.id);
        if (!transaction) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        res.status(200).json(transaction);
    } catch (error) {
        next(error);
    }
};

const createTransaction = async (req, res, next) => {
    try {
        const ownershipError = await checkOwnership(req.body, req.user.id);
        if (ownershipError) {
            return res.status(404).json({ error: ownershipError });
        }

        const newId = await transactionModel.createTransaction(req.user.id, buildTransaction(req.body));
        const transaction = await transactionModel.getTransactionById(newId, req.user.id);

        res.status(201).json(transaction);
    } catch (error) {
        if (error.code === 'ER_TRUNCATED_WRONG_VALUE') {
            return res.status(400).json({ error: 'transaction_date is not a real date' });
        }
        next(error);
    }
};

const updateTransaction = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid transaction ID' });
        }

        const ownershipError = await checkOwnership(req.body, req.user.id);
        if (ownershipError) {
            return res.status(404).json({ error: ownershipError });
        }

        const affectedRows = await transactionModel.updateTransaction(id, req.user.id, buildTransaction(req.body));
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        const transaction = await transactionModel.getTransactionById(id, req.user.id);
        res.status(200).json(transaction);
    } catch (error) {
        if (error.code === 'ER_TRUNCATED_WRONG_VALUE') {
            return res.status(400).json({ error: 'transaction_date is not a real date' });
        }
        next(error);
    }
};

const deleteTransaction = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid transaction ID' });
        }

        const affectedRows = await transactionModel.deleteTransaction(id, req.user.id);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Transaction not found' });
        }

        res.status(200).json({ message: 'Transaction deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getTransactions, getTransaction, createTransaction, updateTransaction, deleteTransaction };