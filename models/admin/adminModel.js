const { pool } = require('../db');

const getAllUsers = async () => {
    const [rows] = await pool.query('select id, name, email, role from users');
    return rows;
};

const deleteUser = async (id) => {
    const [result] = await pool.query('delete from users where id = ?', [id]);
    return result.affectedRows;
};

const getAuthLogs = async () => {
    const [rows] = await pool.query(
        'select id, user_id, email, event, status, ip_address, created_at from auth_logs order by id desc'
    );
    return rows;
};

const getStats = async () => {
    const [users] = await pool.query('select count(*) as total from users');
    const [accounts] = await pool.query('select count(*) as total from accounts');
    const [transactions] = await pool.query('select count(*) as total from transactions');
    return {
        users: users[0].total,
        accounts: accounts[0].total,
        transactions: transactions[0].total
    };
};

module.exports = { getAllUsers, deleteUser, getAuthLogs, getStats };