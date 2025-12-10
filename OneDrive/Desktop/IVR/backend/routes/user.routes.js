const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect } = require('../middleware/auth');

// All user routes require authentication
router.use(protect);

router.get('/profile', userController.getProfile);
router.put('/profile', userController.updateProfile);
router.put('/language', userController.updateLanguagePreference);
router.put('/notifications', userController.updateNotificationSettings);
router.post('/device-token', userController.registerDeviceToken);
router.get('/activity', userController.getUserActivity);

module.exports = router;
