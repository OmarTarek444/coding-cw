const { app } = require('./index.js');
const db = require('./models/db.js');

const PORT = 3000;

const tables = [
    db.createUsersTable,
    db.createAccountsTable,
    db.createCategoriesTable,
    db.createTransactionsTable,
    db.createAuthLogsTable,
    db.createMoneyRequestsTable,
    db.createRequestPaymentsTable,
    db.createBudgetsTable,
    db.createSavingsGoalsTable,
    db.createSellerRequestsTable,
    db.createPaymentPlansTable,
    db.createListingsTable,
    db.createListingPlansTable,
    db.createPurchasesTable
];

const startServer = async () => {
    try {
        for (let i = 0; i < tables.length; i++) {
            await db.pool.query(tables[i]);
        }

        const [rows] = await db.pool.query(db.countDefaultCategories);
        if (rows[0].total === 0) {
            await db.pool.query(db.insertDefaultCategories);
        }

        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Database setup failed:', error.message);
    }
};

startServer();
