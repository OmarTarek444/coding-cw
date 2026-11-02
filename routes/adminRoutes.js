const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const verifyAdmin = require('../middleware/verifyAdmin');
const adminController = require('../controllers/adminController');

const router = express.Router();

router.use(verifyToken);
router.use(verifyAdmin);

router.get('/users', adminController.getUsers);
router.delete('/users/:id', adminController.deleteUser);
router.get('/logs', adminController.getLogs);
router.get('/stats', adminController.getStats);

module.exports = router;