const axios = require('axios');
const logger = require('../../config/logger');

/**
 * Voice to Text Service - Integrates with AI Service
 */
class VoiceToTextService {
  constructor() {
    this.aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
  }

  /**
   * Transcribe audio file to text
   */
  async transcribe(audioUrl, language = 'en') {
    try {
      const response = await axios.post(`${this.aiServiceUrl}/api/voice-to-text`, {
        audio_url: audioUrl,
        language: language,
      }, {
        timeout: 30000, // 30 seconds timeout
      });

      if (response.data.status === 'success') {
        return response.data.transcription;
      } else {
        throw new Error('Transcription failed');
      }
    } catch (error) {
      logger.error('Voice to text error:', error.message);
      
      // Fallback to mock transcription if AI service is unavailable
      logger.warn('Using mock transcription');
      return '[Mock Transcription] User reported a civic issue via voice call';
    }
  }

  /**
   * Convert text to speech
   */
  async textToSpeech(text, language = 'en') {
    try {
      const response = await axios.post(`${this.aiServiceUrl}/api/text-to-speech`, {
        text: text,
        language: language,
      });

      if (response.data.status === 'success') {
        return response.data.audio_url;
      } else {
        throw new Error('Text-to-speech failed');
      }
    } catch (error) {
      logger.error('Text to speech error:', error.message);
      return null;
    }
  }

  /**
   * Detect language from audio
   */
  async detectLanguage(audioUrl) {
    try {
      const response = await axios.post(`${this.aiServiceUrl}/api/detect-language`, {
        audio_url: audioUrl,
      });

      return response.data.language || 'en';
    } catch (error) {
      logger.error('Language detection error:', error.message);
      return 'en'; // Default to English
    }
  }
}

module.exports = new VoiceToTextService();
