const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const requireRole = require('../../middleware/auth/requireRole');
const validateCategory = require('../../middleware/admin/validateCategory');
const validatePlan = require('../../middleware/admin/validatePlan');
const adminController = require('../../controllers/admin/adminController');
const categoryAdminController = require('../../controllers/admin/categoryAdminController');
const marketplaceAdminController = require('../../controllers/admin/marketplaceAdminController');

const router = express.Router();

router.use(verifyToken);
router.use(requireRole('admin'));

router.get('/users', adminController.getUsers);
router.delete('/users/:id', adminController.deleteUser);
router.get('/logs', adminController.getLogs);
router.get('/stats', adminController.getStats);

router.post('/categories', validateCategory, categoryAdminController.createCategory);
router.put('/categories/:id', validateCategory, categoryAdminController.updateCategory);
router.delete('/categories/:id', categoryAdminController.deleteCategory);

router.get('/seller-requests', marketplaceAdminController.getAllRequests);
router.put('/seller-requests/:id/approve', marketplaceAdminController.approveRequest);
router.put('/seller-requests/:id/reject', marketplaceAdminController.rejectRequest);

router.get('/payment-plans', marketplaceAdminController.getAllPlans);
router.post('/payment-plans', validatePlan, marketplaceAdminController.createPlan);
router.put('/payment-plans/:id', validatePlan, marketplaceAdminController.updatePlan);
router.put('/payment-plans/:id/activate', marketplaceAdminController.activatePlan);
router.put('/payment-plans/:id/deactivate', marketplaceAdminController.deactivatePlan);

router.put('/listings/:id/remove', marketplaceAdminController.removeListing);

module.exports = router;