const express = require('express');
const verifyToken = require('../../middleware/auth/verifyToken');
const validateProfile = require('../../middleware/auth/validateProfile');
const validatePassword = require('../../middleware/auth/validatePassword');
const validatePreferences = require('../../middleware/auth/validatePreferences');
const profileController = require('../../controllers/auth/profileController');

const router = express.Router();

router.use(verifyToken);

router.get('/', profileController.getProfile);
router.put('/', validateProfile, profileController.updateProfile);
router.put('/password', validatePassword, profileController.changePassword);
router.put('/preferences', validatePreferences, profileController.setPreferences);

module.exports = router;