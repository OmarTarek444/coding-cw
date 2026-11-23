const { pool } = require('../db');

const getAllCategories = async () => {
    const [rows] = await pool.query('select id, user_id, name, type from categories');
    return rows;
};

const getCategoryById = async (id) => {
    const [rows] = await pool.query('select id, user_id, name, type from categories where id = ?', [id]);
    return rows[0];
};

const createCategory = async (name, type) => {
    const [result] = await pool.query(
        'insert into categories (user_id, name, type) values (null, ?, ?)',
        [name, type]
    );
    return result.insertId;
};

const updateCategory = async (id, name, type) => {
    const [result] = await pool.query(
        'update categories set name = ?, type = ? where id = ?',
        [name, type, id]
    );
    return result.affectedRows;
};

const deleteCategory = async (id) => {
    const [result] = await pool.query(
        'delete from categories where id = ?',
        [id]
    );
    return result.affectedRows;
};

module.exports = { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory };
