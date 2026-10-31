const express = require('express')
const validatecategory = require('../middleware/validateCategory');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategory);
router.post('/', validatecategory, categoryController.createCategory);
router.put('/:id', validatecategory, categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);


module.exports = router;