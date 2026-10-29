const pool = require('./db');

async function getAllCategories() {
  const [rows] = await pool.query('select id, user_id, name, type from categories');
  return rows;
}

module.exports = {getAllCategories};