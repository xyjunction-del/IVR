const axios = require('axios');
const logger = require('../../config/logger');

/**
 * Exotel IVR Service for handling telephony operations
 * Exotel uses different API structure than Twilio
 */
class ExotelIVRService {
  constructor() {
    this.apiKey = process.env.EXOTEL_API_KEY;
    this.apiToken = process.env.EXOTEL_API_TOKEN;
    this.sid = process.env.EXOTEL_SID;
    this.phoneNumber = process.env.EXOTEL_PHONE_NUMBER;
    
    if (this.apiKey && this.apiToken && this.sid) {
      this.baseUrl = `https://${this.apiKey}:${this.apiToken}@api.exotel.com/v1/Accounts/${this.sid}`;
      logger.info('Exotel IVR Service initialized');
    } else {
      logger.warn('Exotel credentials not configured properly');
    }
  }

  /**
   * Generate Exotel Passthru (AppBizLogic) XML for incoming calls
   */
  generateWelcomeMessage() {
    const baseUrl = process.env.PUBLIC_URL || 'https://citysamadhan2025.loca.lt';
    
    return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather action="${baseUrl}/api/v1/ivr/exotel/menu-selection" method="POST" numDigits="1" timeout="10">
    <Say voice="woman" language="hi-IN">
      सिटी समाधान में आपका स्वागत है। 
      हिंदी के लिए 1 दबाएं। 
      अंग्रेजी के लिए 2 दबाएं। 
      बंगाली के लिए 3 दबाएं। 
      मराठी के लिए 4 दबाएं। 
      तमिल के लिए 5 दबाएं। 
      तेलुगु के लिए 6 दबाएं। 
      गुजराती के लिए 7 दबाएं। 
      कन्नड़ के लिए 8 दबाएं। 
      उड़िया के लिए 9 दबाएं। 
      मलयालम के लिए 0 दबाएं।
    </Say>
  </Gather>
  <Say voice="woman" language="hi-IN">हमें आपका चयन प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।</Say>
  <Redirect>${baseUrl}/api/v1/ivr/exotel/incoming-call</Redirect>
</Response>`;
  }

  /**
   * Generate main menu XML based on selected language
   */
  generateMainMenu(language = 'hi') {
    const menuMessages = {
      hi: `नई शिकायत दर्ज करने के लिए 1 दबाएं। 
           शिकायत की स्थिति जानने के लिए 2 दबाएं। 
           सहायता के लिए 3 दबाएं।`,
      en: `Press 1 to file a new complaint. 
           Press 2 to check complaint status. 
           Press 3 to connect with support.`,
      bn: `নতুন অভিযোগ দায়ের করতে 1 টিপুন। 
           অভিযোগের অবস্থা জানতে 2 টিপুন। 
           সহায়তার জন্য 3 টিপুন।`,
      mr: `नवीन तक्रार नोंदवण्यासाठी 1 दाबा। 
           तक्रारीची स्थिती जाणून घेण्यासाठी 2 दाबा। 
           मदतीसाठी 3 दाबा।`,
      ta: `புதிய புகார் பதிவு செய்ய 1 அழுத்தவும். 
           புகார் நிலையை அறிய 2 அழுத்தவும். 
           உதவிக்கு 3 அழுத்தவும்।`,
      te: `కొత్త ఫిర్యాదు నమోదు చేయడానికి 1 నొక్కండి। 
           ఫిర్యాదు స్థితి తెలుసుకోవడానికి 2 నొక్కండి। 
           సహాయం కోసం 3 నొక్కండి।`,
      gu: `નવી ફરિયાદ નોંધાવવા માટે 1 દબાવો। 
           ફરિયાદની સ્થિતિ જાણવા માટે 2 દબાવો। 
           મદદ માટે 3 દબાવો।`,
      kn: `ಹೊಸ ದೂರು ದಾಖಲಿಸಲು 1 ಒತ್ತಿರಿ। 
           ದೂರು ಸ್ಥಿತಿ ತಿಳಿಯಲು 2 ಒತ್ತಿರಿ। 
           ಸಹಾಯಕ್ಕಾಗಿ 3 ಒತ್ತಿರಿ।`,
      or: `ନୂତନ ଅଭିଯୋଗ ଦାଖଲ କରିବାକୁ 1 ଦବାନ୍ତୁ। 
           ଅଭିଯୋଗ ସ୍ଥିତି ଜାଣିବାକୁ 2 ଦବାନ୍ତୁ। 
           ସାହାଯ୍ୟ ପାଇଁ 3 ଦବାନ୍ତୁ।`,
      ml: `പുതിയ പരാതി രജിസ്റ്റർ ചെയ്യാൻ 1 അമർത്തുക। 
           പരാതി നില അറിയാൻ 2 അമർത്തുക। 
           സഹായത്തിനായി 3 അമർത്തുക।`
    };

    const languageCode = {
      hi: 'hi-IN', en: 'en-IN', bn: 'bn-IN', mr: 'mr-IN',
      ta: 'ta-IN', te: 'te-IN', gu: 'gu-IN', kn: 'kn-IN',
      or: 'or-IN', ml: 'ml-IN'
    };

    const baseUrl = process.env.PUBLIC_URL || 'https://citysamadhan2025.loca.lt';
    
    return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Gather action="${baseUrl}/api/v1/ivr/exotel/file-complaint?lang=${language}" method="POST" numDigits="1" timeout="10">
    <Say voice="woman" language="${languageCode[language] || 'hi-IN'}">
      ${menuMessages[language] || menuMessages['hi']}
    </Say>
  </Gather>
  <Say voice="woman" language="${languageCode[language] || 'hi-IN'}">
    हमें आपका चयन प्राप्त नहीं हुआ। कृपया पुनः प्रयास करें।
  </Say>
  <Redirect>${baseUrl}/api/v1/ivr/exotel/menu-selection?lang=${language}</Redirect>
</Response>`;
  }

  /**
   * Generate complaint recording XML
   */
  generateRecordingPrompt(language = 'hi') {
    const prompts = {
      hi: 'कृपया अपनी शिकायत विस्तार से बोलें। बीप की आवाज के बाद बोलना शुरू करें।',
      en: 'Please describe your complaint in detail. Start speaking after the beep.',
      bn: 'অনুগ্রহ করে আপনার অভিযোগ বিস্তারিতভাবে বলুন। বিপ শব্দের পর বলা শুরু করুন।',
      mr: 'कृपया आपली तक्रार तपशीलवार सांगा। बीप नंतर बोलणे सुरू करा।',
      ta: 'உங்கள் புகாரை விரிவாக சொல்லுங்கள். பீப் சத்தத்திற்குப் பிறகு பேசத் தொடங்குங்கள்।',
      te: 'దయచేసి మీ ఫిర్యాదును వివరంగా చెప్పండి। బీప్ శబ్దం తర్వాత మాట్లాడటం ప్రారంభించండి।',
      gu: 'કૃપા કરીને તમારી ફરિયાદ વિગતવાર કહો। બીપ સાંભળ્યા પછી બોલવાનું શરૂ કરો।',
      kn: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ದೂರನ್ನು ವಿವರವಾಗಿ ಹೇಳಿ। ಬೀಪ್ ಆದ ನಂತರ ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ।',
      or: 'ଦୟାକରି ଆପଣଙ୍କର ଅଭିଯୋଗକୁ ବିସ୍ତୃତ ଭାବରେ କୁହନ୍ତୁ। ବିପ୍ ପରେ କହିବା ଆରମ୍ଭ କରନ୍ତୁ।',
      ml: 'നിങ്ങളുടെ പരാതി വിശദമായി പറയുക. ബീപ്പിന് ശേഷം സംസാരിക്കാൻ ആരംഭിക്കുക।'
    };

    const languageCode = {
      hi: 'hi-IN', en: 'en-IN', bn: 'bn-IN', mr: 'mr-IN',
      ta: 'ta-IN', te: 'te-IN', gu: 'gu-IN', kn: 'kn-IN',
      or: 'or-IN', ml: 'ml-IN'
    };

    const baseUrl = process.env.PUBLIC_URL || 'https://citysamadhan2025.loca.lt';
    
    return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="woman" language="${languageCode[language] || 'hi-IN'}">
    ${prompts[language] || prompts['hi']}
  </Say>
  <Record maxLength="60" finishOnKey="#" action="${baseUrl}/api/v1/ivr/exotel/process-recording?lang=${language}" method="POST" />
</Response>`;
  }

  /**
   * Make an outbound call using Exotel
   */
  async makeCall(to, callerId, url) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/Calls/connect.json`,
        new URLSearchParams({
          From: callerId || this.phoneNumber,
          To: to,
          Url: url,
          CallType: 'trans'
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      logger.info(`Exotel call initiated to ${to}`);
      return { success: true, data: response.data };
    } catch (error) {
      logger.error('Exotel make call error:', error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Send SMS using Exotel
   */
  async sendSMS(to, message) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/Sms/send.json`,
        new URLSearchParams({
          From: this.phoneNumber,
          To: to,
          Body: message
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      logger.info(`Exotel SMS sent to ${to}`);
      return { success: true, data: response.data };
    } catch (error) {
      logger.error('Exotel send SMS error:', error.message);
      return { success: false, error: error.message };
    }
  }

  /**
   * Get call details
   */
  async getCallDetails(callSid) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/Calls/${callSid}.json`
      );

      return { success: true, data: response.data };
    } catch (error) {
      logger.error('Exotel get call details error:', error.message);
      return { success: false, error: error.message };
    }
  }
}

module.exports = new ExotelIVRService();
