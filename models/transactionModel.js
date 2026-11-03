const pool = require('./db');

const transactionColumns = 'id, user_id, account_id, category_id, to_account_id, description, amount, type, ' +
    "date_format(transaction_date, '%Y-%m-%d') as transaction_date, notes";




const getAllTransactions = async (userID) => {
    const [rows] = await pool.query(
        'select ' + transactionColumns + ' from transactions where user_id = ? order by transaction_date desc, id desc',
        [userID]
    );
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

module.exports = { getAllTransactions, getTransactionById, createTransaction, updateTransaction, deleteTransaction, getAccountMovements };