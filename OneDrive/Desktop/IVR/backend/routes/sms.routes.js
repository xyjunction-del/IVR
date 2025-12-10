const express = require('express');
const router = express.Router();
const smsController = require('../controllers/sms.controller');

// Send SMS notification
router.post('/send', smsController.sendSMS);

// Send complaint status update
router.post('/status-update', smsController.sendStatusUpdate);

// Send OTP
router.post('/send-otp', smsController.sendOTP);

// Webhook for SMS delivery status
router.post('/delivery-status', smsController.deliveryStatus);

module.exports = router;
