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

const createCategory = async (req, res, next) => {
    try {
        const name = req.body.name.trim();
        const type = req.body.type;
        const newId = await categoryModel.createCategory(name, type);
        const category = await categoryModel.getCategoryById(newId);

        res.status(201).json(category);
    } catch (error) {
        next(error);
    }
};

const updateCategory = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid category ID' });
        }

        const name = req.body.name.trim();
        const type = req.body.type;

        const affectedRows = await categoryModel.updateCategory(id, name, type);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        const category = await categoryModel.getCategoryById(id);
        res.status(200).json(category);
    } catch (error) {
        next(error);
    }
};

const deleteCategory = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({ error: 'Invalid category ID' });
        }

        const affectedRows = await categoryModel.deleteCategory(id);
        if (affectedRows === 0) {
            return res.status(404).json({ error: 'Category not found' });
        }

        res.status(200).json({ message: 'Category deleted successfully' });
    } catch (error) {
        next(error);
    }
};

module.exports = { getCategories, getCategory, createCategory, updateCategory, deleteCategory };