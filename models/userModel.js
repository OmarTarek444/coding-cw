const pool = require('./db');

const getUserByEmail = async (email) => {
    const [rows] = await pool.query(
        'select id, name, email, password_hash, role from users where email = ?',
        [email]
    );
    return rows[0];
};

const createUser = async (name, email, passwordHash) => {
    const [result] = await pool.query(
        'insert into users (name, email, password_hash, role) values (?, ?, ?, ?)',
        [name, email, passwordHash, 'user']
    );
    return result.insertId;
};

module.exports = { getUserByEmail, createUser };