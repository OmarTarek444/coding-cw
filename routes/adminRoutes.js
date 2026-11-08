const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const requireRole = require('../middleware/requireRole');
const adminController = require('../controllers/adminController');
const sellerRequestController = require('../controllers/sellerRequestController');

const router = express.Router();

router.use(verifyToken);
router.use(requireRole('admin'));

router.get('/users', adminController.getUsers);
router.delete('/users/:id', adminController.deleteUser);
router.get('/logs', adminController.getLogs);
router.get('/stats', adminController.getStats);
router.get('/seller-requests', sellerRequestController.getAllRequests);
router.put('/seller-requests/:id/approve', sellerRequestController.approveRequest);
router.put('/seller-requests/:id/reject', sellerRequestController.rejectRequest);

module.exports = router;