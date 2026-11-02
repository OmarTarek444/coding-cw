const express = require('express')
const validatecategory = require('../middleware/validateCategory');
const router = express.Router();
const categoryController = require('../controllers/categoryController');
const verifyToken = require('../middleware/verifyToken');
const verifyAdmin = require('../middleware/verifyAdmin');


router.get('/', categoryController.getCategories);
router.get('/:id', categoryController.getCategory);
router.post('/',verifyToken, verifyAdmin, validatecategory, categoryController.createCategory);
router.put('/:id', verifyToken, verifyAdmin, validatecategory, categoryController.updateCategory);
router.delete('/:id', verifyToken, verifyAdmin, categoryController.deleteCategory);


module.exports = router;