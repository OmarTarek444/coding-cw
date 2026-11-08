const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const requireRole = require('../middleware/requireRole');
const adminController = require('../controllers/adminController');

const router = express.Router();

router.use(verifyToken);
router.use(requireRole('admin'));

router.get('/users', adminController.getUsers);
router.delete('/users/:id', adminController.deleteUser);
router.get('/logs', adminController.getLogs);
router.get('/stats', adminController.getStats);

module.exports = router;