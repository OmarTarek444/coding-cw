const { pool } = require('../db');

const purchaseColumns =
    'select pu.id, pu.listing_id, l.title, l.seller_id, s.name as seller_name, l.seller_account_id, ' +
    'pu.buyer_id, b.name as buyer_name, pu.buyer_account_id, pu.plan_id, p.name as plan_name, ' +
    'pu.total, pu.total * 100 as total_cents, pu.months, pu.payments_made, pu.status, pu.created_at ' +
    'from purchases as pu ' +
    'join listings as l on l.id = pu.listing_id ' +
    'join users as s on s.id = l.seller_id ' +
    'join users as b on b.id = pu.buyer_id ' +
    'join payment_plans as p on p.id = pu.plan_id ';

const getPurchasesByBuyer = async (buyerID) => {
    const [rows] = await pool.query(
        purchaseColumns + 'where pu.buyer_id = ?',
        [buyerID]
    );
    return rows;
};

const getSalesBySeller = async (sellerID) => {
    const [rows] = await pool.query(
        purchaseColumns + 'where l.seller_id = ?',
        [sellerID]
    );
    return rows;
};

const getPurchaseById = async (id) => {
    const [rows] = await pool.query(
        purchaseColumns + 'where pu.id = ?',
        [id]
    );
    return rows[0];
};

const createPurchase = async (buyerID, purchase) => {
    const [result] = await pool.query(
        'insert into purchases (listing_id, buyer_id, buyer_account_id, plan_id, total, months) values (?, ?, ?, ?, ?, ?)',
        [purchase.listingId, buyerID, purchase.accountId, purchase.planId, purchase.total, purchase.months]
    );
    return result.insertId;
};

const addPayment = async (id) => {
    const [result] = await pool.query(
        'update purchases set payments_made = payments_made + 1 where id = ?',
        [id]
    );
    return result.affectedRows;
};

const updateStatus = async (id, status) => {
    const [result] = await pool.query(
        'update purchases set status = ? where id = ?',
        [status, id]
    );
    return result.affectedRows;
};

module.exports = { getPurchasesByBuyer, getSalesBySeller, getPurchaseById, createPurchase, addPayment, updateStatus };