const express = require('express');
const cookieParser = require('cookie-parser');
const setEmptyBody = require('./middleware/setEmptyBody');
const logRequest = require('./middleware/logRequest');
const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const accountRoutes = require('./routes/accountRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const moneyRequestRoutes = require('./routes/moneyRequestRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const savingsGoalRoutes = require('./routes/savingsGoalRoutes');
const reportRoutes = require('./routes/reportRoutes');
const sellerRequestRoutes = require('./routes/sellerRequestRoutes');
const paymentPlanRoutes = require('./routes/paymentPlanRoutes');
const listingRoutes = require('./routes/listingRoutes');
const purchaseRoutes = require('./routes/purchaseRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

app.use(express.json({ inflate: false }));
app.use(cookieParser());
app.use(setEmptyBody);
app.use(logRequest);

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/profile', profileRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/accounts', accountRoutes);
app.use('/api/v1/transactions', transactionRoutes);
app.use('/api/v1/money-requests', moneyRequestRoutes);
app.use('/api/v1/budgets', budgetRoutes);
app.use('/api/v1/savings-goals', savingsGoalRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/seller-requests', sellerRequestRoutes);
app.use('/api/v1/payment-plans', paymentPlanRoutes);
app.use('/api/v1/listings', listingRoutes);
app.use('/api/v1/purchases', purchaseRoutes);
app.use('/api/v1/admin', adminRoutes);

app.use((err, req, res, next) => {
    console.error(err.message);
    if (err.status === 400 || err.status === 413 || err.status === 415) {
        return res.status(err.status).json({ error: 'Invalid request body' });
    }
    res.status(500).json({ error: 'Server Error' });
});

module.exports = { app };