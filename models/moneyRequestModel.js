const { pool } = require('./db');

const requestColumns =
    'select r.id, r.from_user_id, f.name as from_name, r.to_user_id, t.name as to_name, ' +
    'r.from_account_id, r.amount, r.paid, r.amount - r.paid as remaining, ' +
    '(r.amount - r.paid) * 100 as remaining_cents, r.reason, r.category_id, ' +
    "date_format(r.due_date, '%Y-%m-%d') as due_date, r.status, r.created_at, " +
    'r.due_date < curdate() as is_overdue ' +
    'from money_requests as r ' +
    'join users as f on f.id = r.from_user_id ' +
    'join users as t on t.id = r.to_user_id ';

const createRequest = async (request) => {
    const [result] = await pool.query(
        'insert into money_requests (from_user_id, to_user_id, from_account_id, amount, reason, category_id, due_date) ' +
        'values (?, ?, ?, ?, ?, ?, ?)',
        [request.fromUserId, request.toUserId, request.fromAccountId, request.amount, request.reason, request.categoryId, request.dueDate]
    );
    return result.insertId;
};

const getRequestById = async (id) => {
    const [rows] = await pool.query(
        requestColumns + 'where r.id = ?',
        [id]
    );
    return rows[0];
};

const getRequestsForUser = async (userID) => {
    const [rows] = await pool.query(
        requestColumns + 'where r.from_user_id = ? or r.to_user_id = ? order by r.id desc',
        [userID, userID]
    );
    return rows;
};

const getPayments = async (requestId) => {
    const [rows] = await pool.query(
        'select id, account_id, amount, paid_at from request_payments where request_id = ?',
        [requestId]
    );
    return rows;
};

const updateStatus = async (id, status) => {
    const [result] = await pool.query(
        'update money_requests set status = ? where id = ?',
        [status, id]
    );
    return result.affectedRows;
};

const createPayment = async (requestId, accountId, amount) => {
    const [result] = await pool.query(
        'insert into request_payments (request_id, account_id, amount) values (?, ?, ?)',
        [requestId, accountId, amount]
    );
    return result.insertId;
};

const addToPaid = async (id, amount) => {
    const [result] = await pool.query(
        'update money_requests set paid = paid + ? where id = ?',
        [amount, id]
    );
    return result.affectedRows;
};

module.exports = { createRequest, getRequestById, getRequestsForUser, getPayments, updateStatus, createPayment, addToPaid };