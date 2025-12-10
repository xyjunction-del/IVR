"""
Voice to Text Service using Google Speech-to-Text API
Supports multiple Indian languages
"""

import os
from google.cloud import speech
from gtts import gTTS
import tempfile

class VoiceToTextService:
    def __init__(self):
        # Initialize Google Cloud Speech client
        credentials_path = os.getenv('GOOGLE_APPLICATION_CREDENTIALS')
        if credentials_path:
            self.client = speech.SpeechClient()
        else:
            print("Warning: Google Cloud credentials not found")
            self.client = None
        
        # Language code mapping
        self.language_codes = {
            'hi': 'hi-IN',  # Hindi
            'en': 'en-IN',  # English (India)
            'bn': 'bn-IN',  # Bengali
            'mr': 'mr-IN',  # Marathi
            'ta': 'ta-IN',  # Tamil
            'te': 'te-IN',  # Telugu
            'gu': 'gu-IN',  # Gujarati
            'kn': 'kn-IN',  # Kannada
            'or': 'or-IN',  # Odia
            'ml': 'ml-IN',  # Malayalam
        }
    
    def transcribe(self, audio_file_path: str, language: str = 'en') -> str:
        """
        Transcribe audio file to text
        
        Args:
            audio_file_path: Path to audio file
            language: Language code (hi, en, bn, etc.)
        
        Returns:
            Transcribed text
        """
        if not self.client:
            return "[Transcription service not available]"
        
        try:
            # Get language code
            language_code = self.language_codes.get(language, 'en-IN')
            
            # Load audio file
            with open(audio_file_path, 'rb') as audio_file:
                content = audio_file.read()
            
            audio = speech.RecognitionAudio(content=content)
            
            config = speech.RecognitionConfig(
                encoding=speech.RecognitionConfig.AudioEncoding.LINEAR16,
                sample_rate_hertz=8000,
                language_code=language_code,
                enable_automatic_punctuation=True,
                model='default',
            )
            
            # Perform transcription
            response = self.client.recognize(config=config, audio=audio)
            
            # Extract transcription
            transcription = ""
            for result in response.results:
                transcription += result.alternatives[0].transcript + " "
            
            return transcription.strip()
        
        except Exception as e:
            print(f"Transcription error: {e}")
            return f"[Error: {str(e)}]"
    
    def text_to_speech(self, text: str, language: str = 'en') -> str:
        """
        Convert text to speech
        
        Args:
            text: Text to convert
            language: Language code
        
        Returns:
            URL/path to generated audio file
        """
        try:
            # Map language codes for gTTS
            lang_map = {
                'hi': 'hi',
                'en': 'en',
                'bn': 'bn',
                'mr': 'mr',
                'ta': 'ta',
                'te': 'te',
                'gu': 'gu',
                'kn': 'kn',
                'or': 'or',
                'ml': 'ml',
            }
            
            lang = lang_map.get(language, 'en')
            
            # Generate speech
            tts = gTTS(text=text, lang=lang, slow=False)
            
            # Save to temporary file
            temp_file = tempfile.NamedTemporaryFile(delete=False, suffix='.mp3')
            tts.save(temp_file.name)
            
            return temp_file.name
        
        except Exception as e:
            print(f"Text-to-speech error: {e}")
            return None
