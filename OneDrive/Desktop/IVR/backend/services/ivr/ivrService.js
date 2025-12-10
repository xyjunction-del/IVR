const twilio = require('twilio');
const logger = require('../../config/logger');

/**
 * IVR Service for handling telephony operations
 */
class IVRService {
  constructor() {
    // Initialize Twilio client if credentials are available and valid
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    
    if (accountSid && authToken && accountSid.startsWith('AC')) {
      try {
        this.client = twilio(accountSid, authToken);
        this.phoneNumber = process.env.TWILIO_PHONE_NUMBER;
        logger.info('IVR Service initialized with Twilio');
      } catch (error) {
        logger.warn('Twilio initialization failed:', error.message);
        this.client = null;
      }
    } else {
      logger.warn('Twilio credentials not configured properly. IVR service running in mock mode.');
      this.client = null;
    }
  }

  /**
   * Make an outbound call
   */
  async makeCall(to, url) {
    try {
      if (!this.client) {
        logger.info(`[IVR Mock] Would call ${to} with URL: ${url}`);
        return { success: true, mock: true };
      }

      const call = await this.client.calls.create({
        to: to,
        from: this.phoneNumber,
        url: url,
      });

      logger.info(`Call initiated to ${to}: ${call.sid}`);
      return { success: true, callSid: call.sid };
    } catch (error) {
      logger.error('Make call error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get call status
   */
  async getCallStatus(callSid) {
    try {
      if (!this.client) {
        return { status: 'completed', mock: true };
      }

      const call = await this.client.calls(callSid).fetch();
      return { status: call.status, duration: call.duration };
    } catch (error) {
      logger.error('Get call status error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * End an active call
   */
  async endCall(callSid) {
    try {
      if (!this.client) {
        logger.info(`[IVR Mock] Would end call ${callSid}`);
        return { success: true, mock: true };
      }

      await this.client.calls(callSid).update({ status: 'completed' });
      logger.info(`Call ended: ${callSid}`);
      return { success: true };
    } catch (error) {
      logger.error('End call error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get available phone numbers
   */
  async getAvailableNumbers(areaCode = '800') {
    try {
      if (!this.client) {
        return { numbers: [], mock: true };
      }

      const numbers = await this.client
        .availablePhoneNumbers('IN')
        .tollFree.list({ areaCode: areaCode, limit: 20 });

      return { numbers: numbers.map(n => n.phoneNumber) };
    } catch (error) {
      logger.error('Get available numbers error:', error);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new IVRService();
