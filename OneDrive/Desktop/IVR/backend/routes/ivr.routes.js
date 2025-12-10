const express = require('express');
const router = express.Router();
const ivrController = require('../controllers/ivr.controller');

// IVR webhook endpoint (receives calls from Twilio/Exotel)
router.post('/incoming-call', ivrController.handleIncomingCall);

// Handle user menu selection
router.post('/menu-selection', ivrController.handleMenuSelection);

// File new complaint via IVR
router.post('/file-complaint', ivrController.fileComplaint);

// Check complaint status via IVR
router.post('/check-status', ivrController.checkStatus);

// Record voice complaint
router.post('/record-voice', ivrController.recordVoice);

// Connect to support
router.post('/connect-support', ivrController.connectToSupport);

// Callback status webhook
router.post('/status-callback', ivrController.statusCallback);

module.exports = router;
