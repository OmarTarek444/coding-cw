const { pool } = require('../db');

const getAllAccounts = async (userID) => {
    const [rows] = await pool.query(
        'select id, user_id, name, type, opening_balance, opening_balance * 100 as opening_cents from accounts where user_id = ?',
        [userID]
    );
    return rows;
};

const getAccountById = async (id, userID) => {
    const [rows] = await pool.query(
        'select id, user_id, name, type, opening_balance, opening_balance * 100 as opening_cents from accounts where id = ? and user_id = ?',
        [id, userID]
    );
    return rows[0];
};

const createAccount = async (userID, name, type, openingBalance) => {
    const [result] = await pool.query(
        'insert into accounts (user_id, name, type, opening_balance) values (?, ?, ?, ?)',
        [userID, name, type, openingBalance]
    );
    return result.insertId;
};

const updateAccount = async (id, userID, name, type, openingBalance) => {
    const [result] = await pool.query(
        'update accounts set name = ?, type = ?, opening_balance = ? where id = ? and user_id = ?',
        [name, type, openingBalance, id, userID]
    );
    return result.affectedRows;
};

const deleteAccount = async (id, userID) => {
    const [result] = await pool.query(
        'delete from accounts where id = ? and user_id = ?',
        [id, userID]
    );
    return result.affectedRows;
};

const countAccountLinks = async (id) => {
    const [requests] = await pool.query(
        'select count(*) as total from money_requests where from_account_id = ?',
        [id]
    );
    const [payments] = await pool.query(
        'select count(*) as total from request_payments where account_id = ?',
        [id]
    );
    const [transfers] = await pool.query(
        'select count(*) as total from transactions where type = ? and (account_id = ? or to_account_id = ?)',
        ['transfer', id, id]
    );

    const [listings] = await pool.query(
        'select count(*) as total from listings where seller_account_id = ?',
        [id]
    );
    const [purchases] = await pool.query(
        'select count(*) as total from purchases where buyer_account_id = ?',
        [id]
    );

       return requests[0].total + payments[0].total + transfers[0].total + listings[0].total + purchases[0].total;


};

module.exports = { getAllAccounts, getAccountById, createAccount, updateAccount, deleteAccount, countAccountLinks };
