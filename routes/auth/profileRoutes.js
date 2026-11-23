const express = require('express');
const verifyToken = require('../middleware/verifyToken');
const validateProfile = require('../middleware/validateProfile');
const validatePassword = require('../middleware/validatePassword');
const validatePreferences = require('../middleware/validatePreferences');
const profileController = require('../controllers/profileController');

const router = express.Router();

router.use(verifyToken);

router.get('/', profileController.getProfile);
router.put('/', validateProfile, profileController.updateProfile);
router.put('/password', validatePassword, profileController.changePassword);
router.put('/preferences', validatePreferences, profileController.setPreferences);

module.exports = router;