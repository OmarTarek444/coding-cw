const { pool } = require('../db');

const listingColumns =
    'select l.id, l.seller_id, u.name as seller_name, l.seller_account_id, l.title, l.description, l.price, l.price * 100 as price_cents, l.status, l.created_at ' +    'from listings as l ' +
    'join users as u on u.id = l.seller_id ';

const getAvailableListings = async () => {
    const [rows] = await pool.query(listingColumns + "where l.status = 'available'");
    return rows;
};

const getListingsBySeller = async (sellerID) => {
    const [rows] = await pool.query(
        listingColumns + 'where l.seller_id = ?',
        [sellerID]
    );
    return rows;
};

const getListingById = async (id) => {
    const [rows] = await pool.query(
        listingColumns + 'where l.id = ?',
        [id]
    );
    return rows[0];
};

const getListingPlans = async (listingID) => {
    const [rows] = await pool.query(
        'select p.id, p.name, p.months, p.status ' +
        'from listing_plans as lp ' +
        'join payment_plans as p on p.id = lp.plan_id ' +
        'where lp.listing_id = ?',
        [listingID]
    );
    return rows;
};

const createListing = async (sellerID, listing) => {
    const [result] = await pool.query(
        'insert into listings (seller_id, seller_account_id, title, description, price) values (?, ?, ?, ?, ?)',
        [sellerID, listing.accountId, listing.title, listing.description, listing.price]
    );
    return result.insertId;
};

const updateListing = async (id, listing) => {
    const [result] = await pool.query(
        'update listings set seller_account_id = ?, title = ?, description = ?, price = ? where id = ?',
        [listing.accountId, listing.title, listing.description, listing.price, id]
    );
    return result.affectedRows;
};

const addListingPlan = async (listingID, planID) => {
    const [result] = await pool.query(
        'insert into listing_plans (listing_id, plan_id) values (?, ?)',
        [listingID, planID]
    );
    return result.affectedRows;
};

const removeListingPlans = async (listingID) => {
    const [result] = await pool.query(
        'delete from listing_plans where listing_id = ?',
        [listingID]
    );
    return result.affectedRows;
};

const updateStatus = async (id, status) => {
    const [result] = await pool.query(
        'update listings set status = ? where id = ?',
        [status, id]
    );
    return result.affectedRows;
};

const deleteListing = async (id) => {
    const [result] = await pool.query(
        'delete from listings where id = ?',
        [id]
    );
    return result.affectedRows;
};

module.exports = { getAvailableListings, getListingsBySeller, getListingById, getListingPlans, createListing, updateListing, addListingPlan, removeListingPlans, updateStatus, deleteListing };