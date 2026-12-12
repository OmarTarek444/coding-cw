const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const setEmptyBody = require('./middleware/common/setEmptyBody');
const logRequest = require('./middleware/common/logRequest');
const authRoutes = require('./routes/auth/authRoutes');
const profileRoutes = require('./routes/auth/profileRoutes');
const categoryRoutes = require('./routes/finance/categoryRoutes');
const accountRoutes = require('./routes/finance/accountRoutes');
const transactionRoutes = require('./routes/finance/transactionRoutes');
const moneyRequestRoutes = require('./routes/moneyRequests/moneyRequestRoutes');
const savingsGoalRoutes = require('./routes/finance/savingsGoalRoutes');
const reportRoutes = require('./routes/finance/reportRoutes');
const sellerRequestRoutes = require('./routes/marketplace/sellerRequestRoutes');
const paymentPlanRoutes = require('./routes/marketplace/paymentPlanRoutes');
const listingRoutes = require('./routes/marketplace/listingRoutes');
const purchaseRoutes = require('./routes/marketplace/purchaseRoutes');
const adminRoutes = require('./routes/admin/adminRoutes');
const countdownRoutes = require('./routes/countdown/countdownRoutes');

const app = express();

app.use(cors({
    origin: 'http://127.0.0.1:5500',
    credentials: true
}));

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
app.use('/api/v1/savings-goals', savingsGoalRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/seller-requests', sellerRequestRoutes);
app.use('/api/v1/payment-plans', paymentPlanRoutes);
app.use('/api/v1/listings', listingRoutes);
app.use('/api/v1/purchases', purchaseRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/countdown', countdownRoutes);

app.use((err, req, res, next) => {
    console.error(err.message);
    if (err.status === 400 || err.status === 413 || err.status === 415) {
        return res.status(err.status).json({ error: 'Invalid request body' });
    }
    res.status(500).json({ error: 'Server Error' });
});

module.exports = { app };