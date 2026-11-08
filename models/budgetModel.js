const { pool } = require('./db');

const budgetColumns =
    'select b.id, b.user_id, b.category_id, c.name as category_name, b.amount, b.amount * 100 as amount_cents, ' +
    "date_format(b.start_date, '%Y-%m-%d') as start_date, date_format(b.end_date, '%Y-%m-%d') as end_date " +
    'from budgets as b ' +
    'join categories as c on c.id = b.category_id ';

const getAllBudgets = async (userID) => {
    const [rows] = await pool.query(
        budgetColumns + 'where b.user_id = ? order by b.start_date desc, b.id desc',
        [userID]
    );
    return rows;
};

const getBudgetById = async (id, userID) => {
    const [rows] = await pool.query(
        budgetColumns + 'where b.id = ? and b.user_id = ?',
        [id, userID]
    );
    return rows[0];
};

const createBudget = async (userID, budget) => {
    const [result] = await pool.query(
        'insert into budgets (user_id, category_id, amount, start_date, end_date) values (?, ?, ?, ?, ?)',
        [userID, budget.categoryId, budget.amount, budget.startDate, budget.endDate]
    );
    return result.insertId;
};

const updateBudget = async (id, userID, budget) => {
    const [result] = await pool.query(
        'update budgets set category_id = ?, amount = ?, start_date = ?, end_date = ? where id = ? and user_id = ?',
        [budget.categoryId, budget.amount, budget.startDate, budget.endDate, id, userID]
    );
    return result.affectedRows;
};

const deleteBudget = async (id, userID) => {
    const [result] = await pool.query(
        'delete from budgets where id = ? and user_id = ?',
        [id, userID]
    );
    return result.affectedRows;
};

module.exports = { getAllBudgets, getBudgetById, createBudget, updateBudget, deleteBudget };