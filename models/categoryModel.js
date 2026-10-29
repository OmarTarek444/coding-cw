const pool = require('./db');

async function getAllCategories() {
  const [rows] = await pool.query('select id, user_id, name, type from categories');
  return rows;}


async function getCategoryById(id) {
  const [rows] = await pool.query('select id, user_id, name, type from categories where id = ?', [id]);
  return rows[0];
}

async function createCategory(name, type) {
    const [result] = await pool.query(
        'insert into categories (user_id, name, type) values (null, ?, ?)',
        [name, type]
    );
    return result.insertId;
}

module.exports = {getAllCategories, getCategoryById, createCategory};

