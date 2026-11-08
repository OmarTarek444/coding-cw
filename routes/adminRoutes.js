const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const requireRole = require('../middleware/requireRole');
const adminController = require('../controllers/adminController');
const sellerRequestController = require('../controllers/sellerRequestController');
const paymentPlanController = require('../controllers/paymentPlanController');
const validatePlan = require('../middleware/validatePlan');
const listingController = require('../controllers/listingController');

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
router.get('/payment-plans', paymentPlanController.getAllPlans);
router.post('/payment-plans', validatePlan, paymentPlanController.createPlan);
router.put('/payment-plans/:id', validatePlan, paymentPlanController.updatePlan);
router.put('/payment-plans/:id/activate', paymentPlanController.activatePlan);
router.put('/payment-plans/:id/deactivate', paymentPlanController.deactivatePlan);
router.put('/listings/:id/remove', listingController.removeListing);

module.exports = router;