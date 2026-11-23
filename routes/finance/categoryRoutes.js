const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const requireRole = require('../../middleware/auth/requireRole');
const validateCategory = require('../../middleware/admin/validateCategory');
const categoryController = require('../../controllers/finance/categoryController');

const router = express.Router();

router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategory);
router.post('/', verifyToken, requireRole('admin'), validateCategory, categoryController.createCategory);
router.put('/:id', verifyToken, requireRole('admin'), validateCategory, categoryController.updateCategory);
router.delete('/:id', verifyToken, requireRole('admin'), categoryController.deleteCategory);

module.exports = router;