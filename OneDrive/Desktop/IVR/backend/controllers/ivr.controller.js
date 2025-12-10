const twilio = require('twilio');
const VoiceResponse = twilio.twiml.VoiceResponse;
const logger = require('../config/logger');
const ivrService = require('../services/ivr/ivrService');
const voiceToTextService = require('../services/ai/voiceToText');
const Complaint = require('../models/Complaint.model');
const User = require('../models/User.model');

/**
 * Handle incoming IVR call
 */
exports.handleIncomingCall = async (req, res) => {
  try {
    const { From, CallSid } = req.body;
    logger.info(`Incoming call from: ${From}, CallSid: ${CallSid}`);

    const twiml = new VoiceResponse();

    // Welcome message with language selection
    const gather = twiml.gather({
      numDigits: 1,
      action: '/api/v1/ivr/menu-selection',
      method: 'POST',
      timeout: 10,
    });

    gather.say(
      {
        voice: 'woman',
        language: 'en-IN',
      },
      'Welcome to City Samadhan. Press 1 for Hindi, 2 for English, 3 for Bengali, 4 for Marathi, 5 for Tamil, 6 for Telugu, 7 for Gujarati, 8 for Kannada, 9 for Odia, 0 for Malayalam.'
    );

    // If user doesn't select, repeat
    twiml.redirect('/api/v1/ivr/incoming-call');

    res.type('text/xml');
    res.send(twiml.toString());
  } catch (error) {
    logger.error('Error in handleIncomingCall:', error);
    res.status(500).send('Internal Server Error');
  }
};

/**
 * Handle menu selection based on language choice
 */
exports.handleMenuSelection = async (req, res) => {
  try {
    const { Digits, From } = req.body;
    const languageMap = {
      '1': 'hi',
      '2': 'en',
      '3': 'bn',
      '4': 'mr',
      '5': 'ta',
      '6': 'te',
      '7': 'gu',
      '8': 'kn',
      '9': 'or',
      '0': 'ml',
    };

    const selectedLanguage = languageMap[Digits] || 'en';
    logger.info(`User ${From} selected language: ${selectedLanguage}`);

    const twiml = new VoiceResponse();
    const gather = twiml.gather({
      numDigits: 1,
      action: `/api/v1/ivr/file-complaint?lang=${selectedLanguage}`,
      method: 'POST',
      timeout: 10,
    });

    // Main menu in selected language
    const menuMessages = {
      hi: 'City Samadhan mein aapka swagat hai. Nai shikayat darz karne ke liye 1 dabayein. Shikayat ki sthiti jaanne ke liye 2 dabayein. Sahayata ke liye 3 dabayein.',
      en: 'Welcome to City Samadhan. Press 1 to file a new complaint. Press 2 to check complaint status. Press 3 to connect with support.',
    };

    gather.say(
      {
        voice: 'woman',
        language: selectedLanguage === 'hi' ? 'hi-IN' : 'en-IN',
      },
      menuMessages[selectedLanguage] || menuMessages['en']
    );

    res.type('text/xml');
    res.send(twiml.toString());
  } catch (error) {
    logger.error('Error in handleMenuSelection:', error);
    res.status(500).send('Internal Server Error');
  }
};

/**
 * File a complaint via IVR
 */
exports.fileComplaint = async (req, res) => {
  try {
    const { Digits, From } = req.body;
    const language = req.query.lang || 'en';

    const twiml = new VoiceResponse();

    if (Digits === '1') {
      // File new complaint - Record voice
      const record = twiml.record({
        action: '/api/v1/ivr/record-voice',
        method: 'POST',
        maxLength: 60,
        transcribe: false,
        recordingStatusCallback: '/api/v1/ivr/status-callback',
      });

      const messages = {
        hi: 'Kripya apni shikayat batayen. Recording shuru hone par apni samasya vistaar se batayen. Recording samaapt karne ke liye koi bhi button dabayein.',
        en: 'Please describe your complaint. After the beep, speak clearly about the issue. Press any key to stop recording.',
      };

      twiml.say(
        {
          voice: 'woman',
          language: language === 'hi' ? 'hi-IN' : 'en-IN',
        },
        messages[language] || messages['en']
      );
    } else if (Digits === '2') {
      // Check status - Redirect to status checker
      twiml.redirect({
        method: 'POST',
      }, `/api/v1/ivr/check-status?lang=${language}`);
    } else if (Digits === '3') {
      // Connect to support
      twiml.redirect({
        method: 'POST',
      }, `/api/v1/ivr/connect-support?lang=${language}`);
    }

    res.type('text/xml');
    res.send(twiml.toString());
  } catch (error) {
    logger.error('Error in fileComplaint:', error);
    res.status(500).send('Internal Server Error');
  }
};

/**
 * Process recorded voice complaint
 */
exports.recordVoice = async (req, res) => {
  try {
    const { RecordingUrl, From, RecordingSid } = req.body;
    const language = req.query.lang || 'en';

    logger.info(`Voice recording received from ${From}: ${RecordingUrl}`);

    // Convert voice to text using AI service
    const transcription = await voiceToTextService.transcribe(RecordingUrl, language);

    // Create complaint
    let user = await User.findOne({ phoneNumber: From });
    if (!user) {
      user = await User.create({
        phoneNumber: From,
        name: 'IVR User',
        preferredLanguage: language,
        role: 'citizen',
      });
    }

    const complaint = await Complaint.create({
      citizenId: user._id,
      phoneNumber: From,
      category: 'other', // Can be enhanced with NLP categorization
      description: {
        text: transcription,
        voiceRecordingUrl: RecordingUrl,
        language: language,
      },
      source: 'ivr',
      status: 'submitted',
    });

    // Send SMS with complaint ID
    const smsService = require('../../services/sms/smsService');
    const messages = {
      hi: `Aapki shikayat darj ho gayi hai. Shikayat ID: ${complaint.complaintId}. Status jaanne ke liye 1800-XXX-XXXX par call karein.`,
      en: `Your complaint has been registered. Complaint ID: ${complaint.complaintId}. Call 1800-XXX-XXXX to check status.`,
    };

    await smsService.sendSMS(From, messages[language] || messages['en']);

    // Voice response
    const twiml = new VoiceResponse();
    const voiceMessages = {
      hi: `Dhanyavaad. Aapki shikayat safalta poorvak darj ho gayi hai. Aapki shikayat ID hai ${complaint.complaintId}. Aapko SMS dwara confirmation bheja jayega.`,
      en: `Thank you. Your complaint has been successfully registered. Your complaint ID is ${complaint.complaintId}. You will receive an SMS confirmation.`,
    };

    twiml.say(
      {
        voice: 'woman',
        language: language === 'hi' ? 'hi-IN' : 'en-IN',
      },
      voiceMessages[language] || voiceMessages['en']
    );

    twiml.hangup();

    res.type('text/xml');
    res.send(twiml.toString());
  } catch (error) {
    logger.error('Error in recordVoice:', error);
    res.status(500).send('Internal Server Error');
  }
};

/**
 * Check complaint status via IVR
 */
exports.checkStatus = async (req, res) => {
  try {
    const { From } = req.body;
    const language = req.query.lang || 'en';

    const twiml = new VoiceResponse();
    const gather = twiml.gather({
      numDigits: 6,
      action: `/api/v1/ivr/status-result?lang=${language}`,
      method: 'POST',
      timeout: 15,
    });

    const messages = {
      hi: 'Kripya apni 6 ank ki shikayat ID darj karein.',
      en: 'Please enter your 6 digit complaint ID.',
    };

    gather.say(
      {
        voice: 'woman',
        language: language === 'hi' ? 'hi-IN' : 'en-IN',
      },
      messages[language] || messages['en']
    );

    res.type('text/xml');
    res.send(twiml.toString());
  } catch (error) {
    logger.error('Error in checkStatus:', error);
    res.status(500).send('Internal Server Error');
  }
};

/**
 * Connect to support
 */
exports.connectToSupport = async (req, res) => {
  try {
    const language = req.query.lang || 'en';
    const twiml = new VoiceResponse();

    const messages = {
      hi: 'Aapko sahayata kendra se joda ja raha hai. Kripya pratiksha karein.',
      en: 'Connecting you to support. Please wait.',
    };

    twiml.say(
      {
        voice: 'woman',
        language: language === 'hi' ? 'hi-IN' : 'en-IN',
      },
      messages[language] || messages['en']
    );

    // Dial support number (configure in env)
    twiml.dial(process.env.SUPPORT_NUMBER || '+911234567890');

    res.type('text/xml');
    res.send(twiml.toString());
  } catch (error) {
    logger.error('Error in connectToSupport:', error);
    res.status(500).send('Internal Server Error');
  }
};

/**
 * Status callback for recording
 */
exports.statusCallback = async (req, res) => {
  try {
    const { RecordingSid, RecordingStatus } = req.body;
    logger.info(`Recording status: ${RecordingStatus} for ${RecordingSid}`);
    res.sendStatus(200);
  } catch (error) {
    logger.error('Error in statusCallback:', error);
    res.status(500).send('Internal Server Error');
  }
};
