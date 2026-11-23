const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const sellerRequestController = require('../../controllers/marketplace/sellerRequestController');

const router = express.Router();

router.use(verifyToken);

router.get('/', sellerRequestController.getMyRequests);
router.post('/', sellerRequestController.createRequest);

module.exports = router;