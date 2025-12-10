const logger = require('../../config/logger');

/**
 * SMS Service using Twilio
 */
class SMSService {
  constructor() {
    // Initialize Twilio client
    const accountSid = process.env.TWILIO_ACCOUNT_SID;
    const authToken = process.env.TWILIO_AUTH_TOKEN;
    
    if (accountSid && authToken && accountSid.startsWith('AC')) {
      try {
        const twilio = require('twilio');
        this.client = twilio(accountSid, authToken);
        this.fromNumber = process.env.TWILIO_PHONE_NUMBER;
        logger.info('SMS Service initialized with Twilio');
      } catch (error) {
        logger.warn('Twilio SMS initialization failed:', error.message);
        this.client = null;
      }
    } else {
      logger.warn('Twilio credentials not configured properly. SMS service running in mock mode.');
      this.client = null;
    }

    // Language templates
    this.templates = {
      complaint_registered: {
        hi: 'आपकी शिकायत दर्ज हो गई है। शिकायत ID: {complaintId}। स्थिति जानने के लिए 1800-XXX-XXXX पर कॉल करें।',
        en: 'Your complaint has been registered. Complaint ID: {complaintId}. Call 1800-XXX-XXXX to check status.',
        bn: 'আপনার অভিযোগ নিবন্ধিত হয়েছে। অভিযোগ আইডি: {complaintId}।',
        mr: 'तुमची तक्रार नोंदवली गेली आहे। तक्रार ID: {complaintId}।',
        ta: 'உங்கள் புகார் பதிவு செய்யப்பட்டது. புகார் ID: {complaintId}।',
        te: 'మీ ఫిర్యాదు నమోదు చేయబడింది. ఫిర్యాదు ID: {complaintId}।',
        gu: 'તમારી ફરિયાદ નોંધાઈ છે। ફરિયાદ ID: {complaintId}।',
        kn: 'ನಿಮ್ಮ ದೂರು ನೋಂದಾಯಿಸಲಾಗಿದೆ. ದೂರು ID: {complaintId}.',
        or: 'ଆପଣଙ୍କ ଅଭିଯୋଗ ରେଜିଷ୍ଟର ହୋଇଛି। ଅଭିଯୋଗ ID: {complaintId}।',
        ml: 'നിങ്ങളുടെ പരാതി രജിസ്റ്റർ ചെയ്തു. പരാതി ID: {complaintId}.',
      },
      status_update: {
        submitted: {
          hi: 'शिकायत {complaintId}: स्थिति - दर्ज की गई।',
          en: 'Complaint {complaintId}: Status - Submitted.',
        },
        acknowledged: {
          hi: 'शिकायत {complaintId}: स्वीकार की गई।',
          en: 'Complaint {complaintId}: Status - Acknowledged.',
        },
        assigned: {
          hi: 'शिकायत {complaintId}: विभाग को सौंपी गई।',
          en: 'Complaint {complaintId}: Status - Assigned to department.',
        },
        in_progress: {
          hi: 'शिकायत {complaintId}: कार्य प्रगति में है।',
          en: 'Complaint {complaintId}: Status - Work in progress.',
        },
        resolved: {
          hi: 'शिकायत {complaintId}: समाधान हो गया। कृपया फीडबैक दें।',
          en: 'Complaint {complaintId}: Status - Resolved. Please provide feedback.',
        },
        closed: {
          hi: 'शिकायत {complaintId}: बंद कर दी गई। धन्यवाद।',
          en: 'Complaint {complaintId}: Status - Closed. Thank you.',
        },
      },
      otp: {
        hi: 'आपका CitySamadhan OTP: {otp}। यह 10 मिनट के लिए मान्य है।',
        en: 'Your CitySamadhan OTP: {otp}. Valid for 10 minutes.',
      },
    };
  }

  /**
   * Send SMS
   */
  async sendSMS(to, message) {
    try {
      if (!this.client) {
        logger.info(`[SMS Mock] To: ${to}, Message: ${message}`);
        return { success: true, mock: true };
      }

      const result = await this.client.messages.create({
        body: message,
        from: this.fromNumber,
        to: to,
      });

      logger.info(`SMS sent to ${to}: ${result.sid}`);
      return { success: true, sid: result.sid };
    } catch (error) {
      logger.error('SMS send error:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send complaint registration SMS
   */
  async sendComplaintRegistered(phoneNumber, complaintId, language = 'en') {
    const template = this.templates.complaint_registered[language] || 
                     this.templates.complaint_registered['en'];
    const message = template.replace('{complaintId}', complaintId);
    return await this.sendSMS(phoneNumber, message);
  }

  /**
   * Send status update SMS
   */
  async sendStatusUpdate(phoneNumber, complaintId, status, language = 'en') {
    const statusTemplates = this.templates.status_update[status];
    if (!statusTemplates) {
      return { success: false, error: 'Invalid status' };
    }

    const template = statusTemplates[language] || statusTemplates['en'];
    const message = template.replace('{complaintId}', complaintId);
    return await this.sendSMS(phoneNumber, message);
  }

  /**
   * Send OTP
   */
  async sendOTP(phoneNumber, otp, language = 'en') {
    const template = this.templates.otp[language] || this.templates.otp['en'];
    const message = template.replace('{otp}', otp);
    return await this.sendSMS(phoneNumber, message);
  }

  /**
   * Send custom message
   */
  async sendCustomMessage(phoneNumber, message) {
    return await this.sendSMS(phoneNumber, message);
  }
}

module.exports = new SMSService();
