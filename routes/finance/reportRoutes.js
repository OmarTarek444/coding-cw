const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const validateFilters = require('../../middleware/finance/validateFilters');
const reportController = require('../../controllers/finance/reportController');

const router = express.Router();

router.use(verifyToken);

router.get('/', validateFilters, reportController.getReport);

module.exports = router;