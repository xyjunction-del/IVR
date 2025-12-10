const smsService = require('../services/sms/smsService');
const logger = require('../config/logger');

/**
 * Send SMS
 */
exports.sendSMS = async (req, res) => {
  try {
    const { phoneNumber, message } = req.body;

    const result = await smsService.sendSMS(phoneNumber, message);

    if (result.success) {
      res.status(200).json({
        status: 'success',
        message: 'SMS sent successfully',
        data: result,
      });
    } else {
      res.status(500).json({
        status: 'error',
        message: 'Failed to send SMS',
        error: result.error,
      });
    }
  } catch (error) {
    logger.error('Send SMS error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error sending SMS',
    });
  }
};

/**
 * Send status update SMS
 */
exports.sendStatusUpdate = async (req, res) => {
  try {
    const { phoneNumber, complaintId, status, language } = req.body;

    const result = await smsService.sendStatusUpdate(
      phoneNumber,
      complaintId,
      status,
      language
    );

    if (result.success) {
      res.status(200).json({
        status: 'success',
        message: 'Status update sent',
      });
    } else {
      res.status(500).json({
        status: 'error',
        message: 'Failed to send status update',
      });
    }
  } catch (error) {
    logger.error('Send status update error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error sending status update',
    });
  }
};

/**
 * Send OTP
 */
exports.sendOTP = async (req, res) => {
  try {
    const { phoneNumber, otp, language } = req.body;

    const result = await smsService.sendOTP(phoneNumber, otp, language);

    if (result.success) {
      res.status(200).json({
        status: 'success',
        message: 'OTP sent successfully',
      });
    } else {
      res.status(500).json({
        status: 'error',
        message: 'Failed to send OTP',
      });
    }
  } catch (error) {
    logger.error('Send OTP error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error sending OTP',
    });
  }
};

/**
 * SMS delivery status webhook
 */
exports.deliveryStatus = async (req, res) => {
  try {
    const { MessageSid, MessageStatus } = req.body;

    logger.info(`SMS delivery status: ${MessageSid} - ${MessageStatus}`);

    res.sendStatus(200);
  } catch (error) {
    logger.error('Delivery status error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error processing delivery status',
    });
  }
};
