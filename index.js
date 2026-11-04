const express = require('express');
const categoryRoutes = require('./routes/categoryRoutes');
const accountRoutes = require('./routes/accountRoutes');
const app = express();
const authRoutes = require('./routes/authRoutes');
const cookieParser = require('cookie-parser');
const transactionRoutes = require('./routes/transactionRoutes');
const adminRoutes = require('./routes/adminRoutes');
const moneyRequestRoutes = require('./routes/moneyRequestRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const savingsGoalRoutes = require('./routes/savingsGoalRoutes');
const reportRoutes = require('./routes/reportRoutes');
const logRequest = require('./middleware/logRequest');
const profileRoutes = require('./routes/profileRoutes');

app.use(express.json());
app.use(cookieParser());
app.use(logRequest);

app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/accounts', accountRoutes);
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/transactions', transactionRoutes);
app.use('/api/v1/admin', adminRoutes);
app.use('/api/v1/money-requests', moneyRequestRoutes);
app.use('/api/v1/budgets', budgetRoutes);
app.use('/api/v1/savings-goals', savingsGoalRoutes);
app.use('/api/v1/reports', reportRoutes);
app.use('/api/v1/profile', profileRoutes);

app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: 'Server Error' });
});




module.exports = { app };