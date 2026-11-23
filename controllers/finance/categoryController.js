const categoryModel = require('../../models/finance/categoryModel');

const getCategories = async (req, res, next) => {
    try {
        const categories = await categoryModel.getAllCategories();
        res.status(200).json(categories);
    } catch (error) {
        next(error);
    }
};

const getCategory = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid category ID' });
        }

        const category = await categoryModel.getCategoryById(id);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }

        res.status(200).json(category);
    } catch (error) {
        next(error);
    }
};

module.exports = { getCategories, getCategory };