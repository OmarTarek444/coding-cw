const purchaseModel = require('../models/purchaseModel');
const listingModel = require('../models/listingModel');
const accountModel = require('../models/accountModel');
const transactionModel = require('../models/transactionModel');
const accountController = require('./accountController');

const splitPrice = (totalCents, months) => {
    const remainder = totalCents % months;
    const monthlyCents = (totalCents - remainder) / months;
    return { monthlyCents: monthlyCents, lastCents: monthlyCents + remainder };
};

const addDetails = (purchase) => {
    const totalCents = Number(purchase.total_cents);
    const split = splitPrice(totalCents, purchase.months);

    let paidCents = split.monthlyCents * purchase.payments_made;
    if (purchase.payments_made === purchase.months) {
        paidCents = totalCents;
    }

    purchase.monthly_amount = split.monthlyCents / 100;
    purchase.last_payment = split.lastCents / 100;
    purchase.paid = paidCents / 100;
    purchase.remaining = (totalCents - paidCents) / 100;
    purchase.payments_left = purchase.months - purchase.payments_made;
    return purchase;
};

const findPlan = (plans, planId) => {
    for (let i = 0; i < plans.length; i++) {
        if (plans[i].id === planId) {
            return plans[i];
        }
    }
    return null;
};

const checkPurchase = async (body, userID) => {
    const listing = await listingModel.getListingById(body.listing_id);
    if (!listing || listing.status === 'removed') {
        return { status: 404, error: 'Listing not found' };
    }

    if (listing.status === 'sold') {
        return { status: 409, error: 'This item has already been sold' };
    }

    if (listing.seller_id === userID) {
        return { status: 400, error: 'You cannot buy your own item' };
    }

    const plans = await listingModel.getListingPlans(listing.id);
    const plan = findPlan(plans, body.plan_id);
    if (!plan || plan.status !== 'active') {
        return { status: 400, error: 'This plan is not available for this item' };
    }

    const account = await accountModel.getAccountById(body.account_id, userID);
    if (!account) {
        return { status: 404, error: 'Account not found' };
    }

    return { listing: listing, plan: plan, account: account };
};

const checkAfford = async (req, res, next) => {
    try {
        const result = await checkPurchase(req.body, req.user.id);
        if (result.error) {
            return res.status(result.status).json({ error: result.error });
        }

        await accountController.addBalance(result.account, req.user.id);
        const split = splitPrice(Number(result.listing.price_cents), result.plan.months);
        const monthly = split.monthlyCents / 100;
        const price = Number(result.listing.price);

        res.status(200).json({
            listing_id: result.listing.id,
            title: result.listing.title,
            plan_name: result.plan.name,
            months: result.plan.months,
            price: price,
            monthly_amount: monthly,
            last_payment: split.lastCents / 100,
            account_balance: result.account.balance,
            can_afford_monthly: result.account.balance >= monthly,
            can_afford_full: result.account.balance >= price
        });
    } catch (error) {
        next(error);
    }
};

const createPurchase = async (req, res, next) => {
    try {
        const result = await checkPurchase(req.body, req.user.id);
        if (result.error) {
            return res.status(result.status).json({ error: result.error });
        }

        const newId = await purchaseModel.createPurchase(req.user.id, {
            listingId: result.listing.id,
            accountId: result.account.id,
            planId: result.plan.id,
            total: result.listing.price,
            months: result.plan.months
        });
        await listingModel.updateStatus(result.listing.id, 'sold');

        const purchase = await purchaseModel.getPurchaseById(newId);
        res.status(201).json(addDetails(purchase));
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ error: 'This item has already been sold' });
        }
        next(error);
    }
};

const getPurchases = async (req, res, next) => {
    try {
        const purchases = await purchaseModel.getPurchasesByBuyer(req.user.id);
        for (let i = 0; i < purchases.length; i++) {
            addDetails(purchases[i]);
        }
        res.status(200).json(purchases);
    } catch (error) {
        next(error);
    }
};

const getSales = async (req, res, next) => {
    try {
        const sales = await purchaseModel.getSalesBySeller(req.user.id);
        for (let i = 0; i < sales.length; i++) {
            addDetails(sales[i]);
        }
        res.status(200).json(sales);
    } catch (error) {
        next(error);
    }
};

const getPurchase = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid purchase ID' });
        }

        const purchase = await purchaseModel.getPurchaseById(id);
        if (!purchase || (purchase.buyer_id !== req.user.id && purchase.seller_id !== req.user.id)) {
            return res.status(404).json({ error: 'Purchase not found' });
        }

        res.status(200).json(addDetails(purchase));
    } catch (error) {
        next(error);
    }
};

const payPurchase = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid purchase ID' });
        }

        const purchase = await purchaseModel.getPurchaseById(id);
        if (!purchase || purchase.buyer_id !== req.user.id) {
            return res.status(404).json({ error: 'Purchase not found' });
        }

        if (purchase.status === 'paid') {
            return res.status(400).json({ error: 'This purchase is already fully paid' });
        }

        const split = splitPrice(Number(purchase.total_cents), purchase.months);
        const paymentNumber = purchase.payments_made + 1;
        let amountCents = split.monthlyCents;
        if (paymentNumber === purchase.months) {
            amountCents = split.lastCents;
        }

        await transactionModel.createTransaction(req.user.id, {
            accountId: purchase.buyer_account_id,
            categoryId: null,
            toAccountId: null,
            description: purchase.title,
            amount: amountCents / 100,
            type: 'expense',
            date: req.body.payment_date,
            notes: 'Purchase #' + id + ' payment ' + paymentNumber + ' of ' + purchase.months + ' to ' + purchase.seller_name
        });

        await transactionModel.createTransaction(purchase.seller_id, {
            accountId: purchase.seller_account_id,
            categoryId: null,
            toAccountId: null,
            description: purchase.title,
            amount: amountCents / 100,
            type: 'income',
            date: req.body.payment_date,
            notes: 'Purchase #' + id + ' payment ' + paymentNumber + ' of ' + purchase.months + ' from ' + purchase.buyer_name
        });

        await purchaseModel.addPayment(id);
        if (paymentNumber === purchase.months) {
            await purchaseModel.updateStatus(id, 'paid');
        }

        const updated = await purchaseModel.getPurchaseById(id);
        res.status(201).json(addDetails(updated));
    } catch (error) {
        if (error.code === 'ER_TRUNCATED_WRONG_VALUE') {
            return res.status(400).json({ error: 'payment_date is not a real date' });
        }
        next(error);
    }
};

module.exports = { checkAfford, createPurchase, getPurchases, getSales, getPurchase, payPurchase };