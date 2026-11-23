const express = require('express');
const categoryController = require('../../controllers/finance/categoryController');

const router = express.Router();

router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategory);

module.exports = router;