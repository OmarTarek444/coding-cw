const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'cw_app',
    password: process.env.DB_password,
    database: 'cw_coding',
    connectionLimit: 10
});

module.exports = pool;