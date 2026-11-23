const { pool } = require('../db');

const createLog = async (userID, email, event, status, ipAddress) => {
    await pool.query(
        'insert into auth_logs (user_id, email, event, status, ip_address) values (?, ?, ?, ?, ?)',
        [userID, email, event, status, ipAddress]
    );
};

module.exports = { createLog };