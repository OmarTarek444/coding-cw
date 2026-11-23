const accountModel = require('../../models/finance/accountModel');
const transactionModel = require('../../models/finance/transactionModel');

const addBalance = async (account, userID) => {
    const movements = await transactionModel.getAccountMovements(account.id, userID);
    let balanceCents = Number(account.opening_cents);

    for (let i = 0; i < movements.length; i++) {
        const amountCents = Number(movements[i].amount_cents);

        if (movements[i].type === 'income') {
            balanceCents = balanceCents + amountCents;
        } else if (movements[i].type === 'expense') {
            balanceCents = balanceCents - amountCents;
        } else if (movements[i].account_id === account.id) {
            balanceCents = balanceCents - amountCents;
        } else {
            balanceCents = balanceCents + amountCents;
        }
    }

    account.balance = balanceCents / 100;
    return account;
};

const getAccounts = async (req, res, next) => {
    try {
        const accounts = await accountModel.getAllAccounts(req.user.id);
        for (let i = 0; i < accounts.length; i++) {
            await addBalance(accounts[i], req.user.id);
        }
        res.status(200).json(accounts);
    } catch (error) {
        next(error);
    }
};

const getAccount = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid account ID' });
        }

        const account = await accountModel.getAccountById(id, req.user.id);
        if (!account) {
            return res.status(404).json({ error: 'Account not found' });
        }
        await addBalance(account, req.user.id);
        res.status(200).json(account);
    } catch (error) {
        next(error);
    }
};

const createAccount = async (req, res, next) => {
    try {
        const name = req.body.name.trim();
        const type = req.body.type;
        const openingBalance = req.body.opening_balance;

        const newId = await accountModel.createAccount(req.user.id, name, type, openingBalance);
        const account = await accountModel.getAccountById(newId, req.user.id);

        await addBalance(account, req.user.id);
        res.status(201).json(account);
    } catch (error) {
        next(error);
    }
};

const updateAccount = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid account ID' });
        }

        const name = req.body.name.trim();
        const type = req.body.type;
        const openingBalance = req.body.opening_balance;

        const affectedRows = await accountModel.updateAccount(id, req.user.id, name, type, openingBalance);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Account not found' });
        }

        const account = await accountModel.getAccountById(id, req.user.id);
        await addBalance(account, req.user.id);
        res.status(200).json(account);
    } catch (error) {
        next(error);
    }
};

const deleteAccount = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid account ID' });
        }

        const account = await accountModel.getAccountById(id, req.user.id);
        if (!account) {
            return res.status(404).json({ error: 'Account not found' });
        }

        const links = await accountModel.countAccountLinks(id);
        if (links > 0) {
            return res.status(409).json({ error: 'This account is used in transfers, money requests or the marketplace, so it cannot be deleted' });
        }

        await accountModel.deleteAccount(id, req.user.id);
        res.status(200).json({ message: 'Account deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAccounts, getAccount, createAccount, updateAccount, deleteAccount };