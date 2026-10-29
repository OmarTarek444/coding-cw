const pool = require('./db');

async function getAllCategories() {
  const [rows] = await pool.query('select id, user_id, name, type from categories');
  return rows;}


async function getCategoryById(id) {
  const [rows] = await pool.query('select id, user_id, name, type from categories where id = ?', [id]);
  return rows[0];
}

module.exports = {getAllCategories, getCategoryById};