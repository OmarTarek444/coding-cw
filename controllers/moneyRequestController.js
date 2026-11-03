const moneyRequestModel = require('../models/moneyRequestModel');
const userModel = require('../models/userModel');
const accountModel = require('../models/accountModel');
const categoryModel = require('../models/categoryModel');
const transactionModel = require('../models/transactionModel');

const addDetails = async (request) => {
    request.payments = await moneyRequestModel.getPayments(request.id);
    request.is_overdue = request.is_overdue === 1 && (request.status === 'pending' || request.status === 'accepted');
    return request;
};

const createRequest = async (req, res, next) => {
    try {
        const receiver = await userModel.getUserByEmail(req.body.to_email);
        if (!receiver) {
            return res.status(404).json({ error: 'No user with that email' });
        }

        if (receiver.id === req.user.id) {
            return res.status(400).json({ error: 'You cannot send a request to yourself' });
        }

        const account = await accountModel.getAccountById(req.body.account_id, req.user.id);
        if (!account) {
            return res.status(404).json({ error: 'Account not found' });
        }

        if (req.body.category_id !== null) {
            const category = await categoryModel.getCategoryById(req.body.category_id);
            if (!category || category.user_id !== null || category.type !== 'expense') {
                return res.status(400).json({ error: 'category_id must be a default expense category' });
            }
        }

        const newId = await moneyRequestModel.createRequest({
            fromUserId: req.user.id,
            toUserId: receiver.id,
            fromAccountId: req.body.account_id,
            amount: req.body.amount,
            reason: req.body.reason.trim(),
            categoryId: req.body.category_id,
            dueDate: req.body.due_date
        });

        const request = await moneyRequestModel.getRequestById(newId);
        res.status(201).json(await addDetails(request));
    } catch (error) {
        if (error.code === 'ER_TRUNCATED_WRONG_VALUE') {
            return res.status(400).json({ error: 'due_date is not a real date' });
        }
        next(error);
    }
};

const getRequests = async (req, res, next) => {
    try {
        const requests = await moneyRequestModel.getRequestsForUser(req.user.id);
        let owedToMeCents = 0;
        let iOweCents = 0;

        for (let i = 0; i < requests.length; i++) {
            await addDetails(requests[i]);
            if (requests[i].status === 'accepted') {
                if (requests[i].from_user_id === req.user.id) {
                    owedToMeCents = owedToMeCents + Number(requests[i].remaining_cents);
                } else {
                    iOweCents = iOweCents + Number(requests[i].remaining_cents);
                }
            }
        }

        res.status(200).json({
            owed_to_me: owedToMeCents / 100,
            i_owe: iOweCents / 100,
            requests: requests
        });
    } catch (error) {
        next(error);
    }
};

const getRequest = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid request ID' });
        }

        const request = await moneyRequestModel.getRequestById(id);
        if (!request || (request.from_user_id !== req.user.id && request.to_user_id !== req.user.id)) {
            return res.status(404).json({ error: 'Request not found' });
        }

        res.status(200).json(await addDetails(request));
    } catch (error) {
        next(error);
    }
};



const changeStatus = async (req, res, next, newStatus) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid request ID' });
        }

        const request = await moneyRequestModel.getRequestById(id);
        if (!request || (request.from_user_id !== req.user.id && request.to_user_id !== req.user.id)) {
            return res.status(404).json({ error: 'Request not found' });
        }

        if (newStatus === 'cancelled' && request.from_user_id !== req.user.id) {
            return res.status(403).json({ error: 'Only the sender can cancel this request' });
        }

        if (newStatus !== 'cancelled' && request.to_user_id !== req.user.id) {
            return res.status(403).json({ error: 'Only the receiver can answer this request' });
        }

        if (request.status !== 'pending') {
            return res.status(400).json({ error: 'Only pending requests can be changed' });
        }

        await moneyRequestModel.updateStatus(id, newStatus);
        const updated = await moneyRequestModel.getRequestById(id);
        res.status(200).json(await addDetails(updated));
    } catch (error) {
        next(error);
    }
};

const acceptRequest = (req, res, next) => {
    return changeStatus(req, res, next, 'accepted');
};

const declineRequest = (req, res, next) => {
    return changeStatus(req, res, next, 'declined');
};

const cancelRequest = (req, res, next) => {
    return changeStatus(req, res, next, 'cancelled');
};

const payRequest = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid request ID' });
        }

        const request = await moneyRequestModel.getRequestById(id);
        if (!request || (request.from_user_id !== req.user.id && request.to_user_id !== req.user.id)) {
            return res.status(404).json({ error: 'Request not found' });
        }

        if (request.to_user_id !== req.user.id) {
            return res.status(403).json({ error: 'Only the person who owes can pay' });
        }

        if (request.status !== 'accepted') {
            return res.status(400).json({ error: 'Only accepted requests can be paid' });
        }

        if (req.body.amount > Number(request.remaining)) {
            return res.status(400).json({ error: 'Payment is more than the amount left (' + request.remaining + ' EGP)' });
        }

        const account = await accountModel.getAccountById(req.body.account_id, req.user.id);
        if (!account) {
            return res.status(404).json({ error: 'Account not found' });
        }

        await transactionModel.createTransaction(req.user.id, {
            accountId: req.body.account_id,
            categoryId: request.category_id,
            toAccountId: null,
            description: request.reason,
            amount: req.body.amount,
            type: 'expense',
            date: req.body.payment_date,
            notes: 'Money request #' + id + ' paid to ' + request.from_name
        });

        await transactionModel.createTransaction(request.from_user_id, {
            accountId: request.from_account_id,
            categoryId: null,
            toAccountId: null,
            description: request.reason,
            amount: req.body.amount,
            type: 'income',
            date: req.body.payment_date,
            notes: 'Money request #' + id + ' paid by ' + request.to_name
        });

        await moneyRequestModel.createPayment(id, req.body.account_id, req.body.amount);
        await moneyRequestModel.addToPaid(id, req.body.amount);

        const updated = await moneyRequestModel.getRequestById(id);
        if (Number(updated.remaining) === 0) {
            await moneyRequestModel.updateStatus(id, 'paid');
            updated.status = 'paid';
        }

        res.status(201).json(await addDetails(updated));
    } catch (error) {
        if (error.code === 'ER_TRUNCATED_WRONG_VALUE') {
            return res.status(400).json({ error: 'payment_date is not a real date' });
        }
        next(error);
    }
};

module.exports = { createRequest, getRequests, getRequest, acceptRequest, declineRequest, cancelRequest, payRequest };