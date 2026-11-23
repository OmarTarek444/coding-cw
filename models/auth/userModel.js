const { pool } = require('../db');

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

const getUserById = async (id) => {
    const [rows] = await pool.query(
        'select id, name, email, password_hash, role from users where id = ?',
        [id]
    );
    return rows[0];
};

const updateName = async (id, name) => {
    const [result] = await pool.query(
        'update users set name = ? where id = ?',
        [name, id]
    );
    return result.affectedRows;
};

const updatePassword = async (id, passwordHash) => {
    const [result] = await pool.query(
        'update users set password_hash = ? where id = ?',
        [passwordHash, id]
    );
    return result.affectedRows;
};

const updateRole = async (id, role) => {
    const [result] = await pool.query(
        'update users set role = ? where id = ?',
        [role, id]
    );
    return result.affectedRows;
};

module.exports = { getUserByEmail, createUser, getUserById, updateName, updatePassword, updateRole };