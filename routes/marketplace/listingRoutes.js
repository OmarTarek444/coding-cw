const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const requireRole = require('../../middleware/auth/requireRole');
const validateListing = require('../../middleware/marketplace/validateListing');
const listingController = require('../../controllers/marketplace/listingController');

const router = express.Router();

router.use(verifyToken);

router.get('/', listingController.getListings);
router.get('/mine', requireRole('seller'), listingController.getMyListings);
router.get('/:id', listingController.getListing);
router.post('/', requireRole('seller'), validateListing, listingController.createListing);
router.put('/:id', requireRole('seller'), validateListing, listingController.updateListing);
router.delete('/:id', requireRole('seller'), listingController.deleteListing);

module.exports = router;