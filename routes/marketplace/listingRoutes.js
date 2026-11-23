const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const requireRole = require('../middleware/requireRole');
const validateListing = require('../middleware/validateListing');
const listingController = require('../controllers/listingController');

const router = express.Router();

router.use(verifyToken);

router.get('/', listingController.getListings);
router.get('/mine', requireRole('seller'), listingController.getMyListings);
router.get('/:id', listingController.getListing);
router.post('/', requireRole('seller'), validateListing, listingController.createListing);
router.put('/:id', requireRole('seller'), validateListing, listingController.updateListing);
router.delete('/:id', requireRole('seller'), listingController.deleteListing);

module.exports = router;