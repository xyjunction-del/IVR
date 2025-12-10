const express = require('express');
const router = express.Router();
const exotelService = require('../services/ivr/exotelService');
const logger = require('../config/logger');

/**
 * Exotel-specific IVR endpoints
 * These endpoints handle Exotel's Passthru (AppBizLogic) webhooks
 */

// Handle incoming call from Exotel
router.post('/incoming-call', (req, res) => {
  try {
    logger.info('Exotel incoming call:', req.body);
    
    const xml = exotelService.generateWelcomeMessage();
    
    res.type('text/xml');
    res.send(xml);
  } catch (error) {
    logger.error('Error in Exotel incoming call:', error);
    res.status(500).send('Internal Server Error');
  }
});

// Handle language/menu selection
router.post('/menu-selection', (req, res) => {
  try {
    const { digits } = req.body;
    logger.info('Exotel menu selection:', { digits });

    const languageMap = {
      '1': 'hi', '2': 'en', '3': 'bn', '4': 'mr',
      '5': 'ta', '6': 'te', '7': 'gu', '8': 'kn',
      '9': 'or', '0': 'ml'
    };

    const selectedLanguage = languageMap[digits] || 'hi';
    const xml = exotelService.generateMainMenu(selectedLanguage);
    
    res.type('text/xml');
    res.send(xml);
  } catch (error) {
    logger.error('Error in Exotel menu selection:', error);
    res.status(500).send('Internal Server Error');
  }
});

// Handle complaint filing
router.post('/file-complaint', (req, res) => {
  try {
    const { digits, lang } = req.query;
    const language = lang || 'hi';
    
    logger.info('Exotel file complaint:', { digits, language });

    if (digits === '1') {
      // User chose to file complaint - start recording
      const xml = exotelService.generateRecordingPrompt(language);
      res.type('text/xml');
      res.send(xml);
    } else if (digits === '2') {
      // Check status - not implemented yet
      res.type('text/xml');
      res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="woman" language="hi-IN">यह सुविधा जल्द ही उपलब्ध होगी।</Say>
  <Hangup/>
</Response>`);
    } else if (digits === '3') {
      // Connect to support
      res.type('text/xml');
      res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="woman" language="hi-IN">कृपया प्रतीक्षा करें, हम आपको सहायता से जोड़ रहे हैं।</Say>
  <Dial>+911234567890</Dial>
</Response>`);
    } else {
      // Invalid selection
      const xml = exotelService.generateMainMenu(language);
      res.type('text/xml');
      res.send(xml);
    }
  } catch (error) {
    logger.error('Error in Exotel file complaint:', error);
    res.status(500).send('Internal Server Error');
  }
});

// Handle recording completion
router.post('/process-recording', async (req, res) => {
  try {
    const { RecordingUrl, CallSid, lang } = req.query;
    const language = lang || 'hi';
    
    logger.info('Exotel recording received:', { RecordingUrl, CallSid, language });

    // TODO: Process the recording
    // 1. Download the recording from RecordingUrl
    // 2. Send to AI service for speech-to-text
    // 3. Classify complaint using NLP
    // 4. Save to database
    // 5. Send SMS confirmation

    const confirmationMessages = {
      hi: 'आपकी शिकायत सफलतापूर्वक दर्ज कर ली गई है। आपको जल्द ही एक एसएमएस प्राप्त होगा। धन्यवाद।',
      en: 'Your complaint has been registered successfully. You will receive an SMS shortly. Thank you.',
    };

    res.type('text/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="woman" language="${language === 'hi' ? 'hi-IN' : 'en-IN'}">
    ${confirmationMessages[language] || confirmationMessages['hi']}
  </Say>
  <Hangup/>
</Response>`);
  } catch (error) {
    logger.error('Error in Exotel process recording:', error);
    res.status(500).send('Internal Server Error');
  }
});

// Status callback from Exotel
router.post('/status-callback', (req, res) => {
  try {
    logger.info('Exotel status callback:', req.body);
    res.sendStatus(200);
  } catch (error) {
    logger.error('Error in Exotel status callback:', error);
    res.status(500).send('Internal Server Error');
  }
});

module.exports = router;
