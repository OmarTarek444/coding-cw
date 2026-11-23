const { pool } = require('../db');

const planColumns = 'select id, name, months, status from payment_plans ';

const getAllPlans = async () => {
    const [rows] = await pool.query(planColumns);
    return rows;
};

const getActivePlans = async () => {
    const [rows] = await pool.query(planColumns + "where status = 'active'");
    return rows;
};

const getPlanById = async (id) => {
    const [rows] = await pool.query(
        planColumns + 'where id = ?',
        [id]
    );
    return rows[0];
};

const createPlan = async (name, months) => {
    const [result] = await pool.query(
        'insert into payment_plans (name, months) values (?, ?)',
        [name, months]
    );
    return result.insertId;
};

const updatePlan = async (id, name, months) => {
    const [result] = await pool.query(
        'update payment_plans set name = ?, months = ? where id = ?',
        [name, months, id]
    );
    return result.affectedRows;
};

const updateStatus = async (id, status) => {
    const [result] = await pool.query(
        'update payment_plans set status = ? where id = ?',
        [status, id]
    );
    return result.affectedRows;
};

module.exports = { getAllPlans, getActivePlans, getPlanById, createPlan, updatePlan, updateStatus };