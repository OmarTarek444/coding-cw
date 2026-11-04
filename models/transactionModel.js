const pool = require('./db');

const transactionColumns = 'id, user_id, account_id, category_id, to_account_id, description, amount, type, ' +
    "date_format(transaction_date, '%Y-%m-%d') as transaction_date, notes";




const getAllTransactions = async (userID, filters) => {
    let sql = 'select ' + transactionColumns + ' from transactions where user_id = ?';
    const values = [userID];

    if (filters.type !== undefined) {
        sql = sql + ' and type = ?';
        values.push(filters.type);
    }

    if (filters.accountId !== undefined) {
        sql = sql + ' and (account_id = ? or to_account_id = ?)';
        values.push(filters.accountId);
        values.push(filters.accountId);
    }

    if (filters.categoryId !== undefined) {
        sql = sql + ' and category_id = ?';
        values.push(filters.categoryId);
    }

    if (filters.from !== undefined) {
        sql = sql + ' and transaction_date >= ?';
        values.push(filters.from);
    }

    if (filters.to !== undefined) {
        sql = sql + ' and transaction_date <= ?';
        values.push(filters.to);
    }

    sql = sql + ' order by transaction_date desc, id desc';

    const [rows] = await pool.query(sql, values);
    return rows;
};

const getTransactionById = async (id, userID) => {
    const [rows] = await pool.query(
        'select ' + transactionColumns + ' from transactions where id = ? and user_id = ?',
        [id, userID]
    );
    return rows[0];
};

const createTransaction = async (userID, transaction) => {
    const [result] = await pool.query(
        'insert into transactions (user_id, account_id, category_id, to_account_id, description, amount, type, transaction_date, notes) ' +
        'values (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [userID, transaction.accountId, transaction.categoryId, transaction.toAccountId,
            transaction.description, transaction.amount, transaction.type, transaction.date, transaction.notes]
    );
    return result.insertId;
};

const updateTransaction = async (id, userID, transaction) => {
    const [result] = await pool.query(
        'update transactions set account_id = ?, category_id = ?, to_account_id = ?, description = ?, ' +
        'amount = ?, type = ?, transaction_date = ?, notes = ? where id = ? and user_id = ?',
        [transaction.accountId, transaction.categoryId, transaction.toAccountId, transaction.description,
        transaction.amount, transaction.type, transaction.date, transaction.notes, id, userID]
    );
    return result.affectedRows;
};
const deleteTransaction = async (id, userID) => {
    const [result] = await pool.query(
        'delete from transactions where id = ? and user_id = ?',
        [id, userID]
    );
    return result.affectedRows;
};


const getAccountMovements = async (accountId, userID) => {
    const [rows] = await pool.query(
        'select account_id, to_account_id, type, amount * 100 as amount_cents from transactions ' +
        'where user_id = ? and (account_id = ? or to_account_id = ?)',
        [userID, accountId, accountId]
    );
    return rows;
};



const getCategorySpending = async (userID, categoryId, startDate, endDate) => {
    const [rows] = await pool.query(
        'select amount * 100 as amount_cents from transactions ' +
        'where user_id = ? and type = ? and category_id = ? and transaction_date >= ? and transaction_date <= ?',
        [userID, 'expense', categoryId, startDate, endDate]
    );
    return rows;
};


const getReportRows = async (userID, from, to) => {
    let sql = "select date_format(t.transaction_date, '%Y-%m') as month, t.type, t.amount * 100 as amount_cents, " +
        'c.name as category_name from transactions as t ' +
        'left join categories as c on c.id = t.category_id ' +
        'where t.user_id = ? and (t.type = ? or t.type = ?)';
    const values = [userID, 'income', 'expense'];

    if (from !== undefined) {
        sql = sql + ' and t.transaction_date >= ?';
        values.push(from);
    }

    if (to !== undefined) {
        sql = sql + ' and t.transaction_date <= ?';
        values.push(to);
    }

    sql = sql + ' order by t.transaction_date';

    const [rows] = await pool.query(sql, values);
    return rows;
};


module.exports = { getAllTransactions, getTransactionById, createTransaction, updateTransaction, deleteTransaction, getAccountMovements, getCategorySpending, getReportRows };