const categoryModel = require('../models/categoryModel');

async function getCategories(req, res, next) {
    try {
        const categories = await categoryModel.getAllCategories();
        res.status(200).json(categories);
    } catch (error) {
        next(error);
    }
}

module.exports = { getCategories };
    