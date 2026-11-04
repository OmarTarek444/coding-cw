const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const validateFilters = require('../middleware/validateFilters');
const reportController = require('../controllers/reportController');

const router = express.Router();

router.use(verifyToken);

router.get('/', validateFilters, reportController.getReport);

module.exports = router;