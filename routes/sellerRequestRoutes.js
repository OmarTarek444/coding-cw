const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const sellerRequestController = require('../controllers/sellerRequestController');

const router = express.Router();

router.use(verifyToken);

router.get('/', sellerRequestController.getMyRequests);
router.post('/', sellerRequestController.createRequest);

module.exports = router;