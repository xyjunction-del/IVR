"""
Translation Service for Multi-language Support
"""

from googletrans import Translator
from typing import Optional

class TranslatorService:
    def __init__(self):
        self.translator = Translator()
        
        # Language code mapping
        self.language_codes = {
            'hi': 'hi',  # Hindi
            'en': 'en',  # English
            'bn': 'bn',  # Bengali
            'mr': 'mr',  # Marathi
            'ta': 'ta',  # Tamil
            'te': 'te',  # Telugu
            'gu': 'gu',  # Gujarati
            'kn': 'kn',  # Kannada
            'or': 'or',  # Odia
            'ml': 'ml',  # Malayalam
        }
    
    def translate(self, text: str, source_lang: str, target_lang: str) -> Optional[str]:
        """
        Translate text from source language to target language
        
        Args:
            text: Text to translate
            source_lang: Source language code
            target_lang: Target language code
        
        Returns:
            Translated text or None if error
        """
        try:
            src = self.language_codes.get(source_lang, source_lang)
            dest = self.language_codes.get(target_lang, target_lang)
            
            result = self.translator.translate(text, src=src, dest=dest)
            return result.text
        
        except Exception as e:
            print(f"Translation error: {e}")
            return None
    
    def detect_language(self, text: str) -> str:
        """
        Detect language of text
        
        Args:
            text: Text to analyze
        
        Returns:
            Detected language code
        """
        try:
            result = self.translator.detect(text)
            return result.lang
        except:
            return 'en'  # Default to English
