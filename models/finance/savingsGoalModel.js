const { pool } = require('../db');

const goalColumns = 'select id, user_id, name, target_amount, saved, target_amount - saved as remaining from savings_goals ';

const getAllGoals = async (userID) => {
    const [rows] = await pool.query(
        goalColumns + 'where user_id = ?',
        [userID]
    );
    return rows;
};

const getGoalById = async (id, userID) => {
    const [rows] = await pool.query(
        goalColumns + 'where id = ? and user_id = ?',
        [id, userID]
    );
    return rows[0];
};

const createGoal = async (userID, name, targetAmount) => {
    const [result] = await pool.query(
        'insert into savings_goals (user_id, name, target_amount) values (?, ?, ?)',
        [userID, name, targetAmount]
    );
    return result.insertId;
};

const updateGoal = async (id, userID, name, targetAmount) => {
    const [result] = await pool.query(
        'update savings_goals set name = ?, target_amount = ? where id = ? and user_id = ?',
        [name, targetAmount, id, userID]
    );
    return result.affectedRows;
};

const deleteGoal = async (id, userID) => {
    const [result] = await pool.query(
        'delete from savings_goals where id = ? and user_id = ?',
        [id, userID]
    );
    return result.affectedRows;
};

const addToSaved = async (id, userID, amount) => {
    const [result] = await pool.query(
        'update savings_goals set saved = saved + ? where id = ? and user_id = ?',
        [amount, id, userID]
    );
    return result.affectedRows;
};

module.exports = { getAllGoals, getGoalById, createGoal, updateGoal, deleteGoal, addToSaved };