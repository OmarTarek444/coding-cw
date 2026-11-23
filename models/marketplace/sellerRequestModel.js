const { pool } = require('../db');

const requestColumns =
    'select r.id, r.user_id, u.name, u.email, u.role, r.status, r.created_at ' +
    'from seller_requests as r ' +
    'join users as u on u.id = r.user_id ';

const getAllRequests = async () => {
    const [rows] = await pool.query(requestColumns);
    return rows;
};

const getRequestsByUser = async (userID) => {
    const [rows] = await pool.query(
        requestColumns + 'where r.user_id = ?',
        [userID]
    );
    return rows;
};

const getRequestById = async (id) => {
    const [rows] = await pool.query(
        requestColumns + 'where r.id = ?',
        [id]
    );
    return rows[0];
};

const getPendingRequest = async (userID) => {
    const [rows] = await pool.query(
        "select id from seller_requests where user_id = ? and status = 'pending'",
        [userID]
    );
    return rows[0];
};

const createRequest = async (userID) => {
    const [result] = await pool.query(
        'insert into seller_requests (user_id) values (?)',
        [userID]
    );
    return result.insertId;
};

const updateStatus = async (id, status) => {
    const [result] = await pool.query(
        'update seller_requests set status = ? where id = ?',
        [status, id]
    );
    return result.affectedRows;
};

module.exports = { getAllRequests, getRequestsByUser, getRequestById, getPendingRequest, createRequest, updateStatus };