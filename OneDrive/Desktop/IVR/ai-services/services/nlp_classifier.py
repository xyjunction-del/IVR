"""
NLP-based Complaint Classifier
Categorizes and prioritizes civic complaints
"""

import re
from typing import Dict
import spacy

class NLPClassifier:
    def __init__(self):
        # Load spaCy model (you may need to download it first)
        try:
            self.nlp = spacy.load("en_core_web_sm")
        except:
            print("Warning: spaCy model not found. Run: python -m spacy download en_core_web_sm")
            self.nlp = None
        
        # Category keywords (expandable)
        self.category_keywords = {
            'water_supply': [
                'water', 'tap', 'supply', 'drinking', 'pipeline', 'leak',
                'पानी', 'जल', 'नल', 'टंकी'
            ],
            'garbage_disposal': [
                'garbage', 'trash', 'waste', 'dustbin', 'dirty', 'cleanliness',
                'कूड़ा', 'कचरा', 'गंदगी', 'सफाई'
            ],
            'streetlight': [
                'light', 'street', 'lamp', 'pole', 'dark', 'electricity',
                'बत्ती', 'लाइट', 'बिजली'
            ],
            'road_repair': [
                'road', 'pothole', 'street', 'highway', 'path', 'repair',
                'सड़क', 'रास्ता', 'गड्ढा'
            ],
            'sewage': [
                'sewage', 'drain', 'overflow', 'smell', 'gutter', 'clog',
                'नाली', 'गंदा पानी', 'सीवेज'
            ],
            'drainage': [
                'drainage', 'rain', 'flood', 'waterlogging',
                'जल निकासी'
            ],
        }
        
        # Urgency keywords
        self.urgency_keywords = {
            'urgent': [
                'urgent', 'emergency', 'immediate', 'critical', 'danger',
                'overflow', 'burst', 'accident', 'injury',
                'तुरंत', 'आपातकाल', 'खतरा'
            ],
            'high': [
                'severe', 'serious', 'major', 'bad', 'terrible',
                'गंभीर', 'बड़ा'
            ],
            'medium': [
                'problem', 'issue', 'concern', 'needs attention',
                'समस्या', 'दिक्कत'
            ],
        }
    
    def categorize(self, text: str, language: str = 'en') -> Dict:
        """
        Categorize complaint based on content
        
        Args:
            text: Complaint text
            language: Language code
        
        Returns:
            Dictionary with category, priority, and confidence
        """
        text_lower = text.lower()
        
        # Count keyword matches for each category
        category_scores = {}
        for category, keywords in self.category_keywords.items():
            score = sum(1 for keyword in keywords if keyword in text_lower)
            if score > 0:
                category_scores[category] = score
        
        # Determine category
        if category_scores:
            best_category = max(category_scores, key=category_scores.get)
            confidence = category_scores[best_category] / len(self.category_keywords[best_category])
        else:
            best_category = 'other'
            confidence = 0.5
        
        # Determine priority
        priority = self._determine_priority(text_lower)
        
        return {
            'category': best_category,
            'priority': priority,
            'confidence': min(confidence, 1.0)
        }
    
    def prioritize(self, text: str, language: str = 'en') -> Dict:
        """
        Determine priority level of complaint
        
        Args:
            text: Complaint text
            language: Language code
        
        Returns:
            Dictionary with priority level, score, and reasoning
        """
        text_lower = text.lower()
        priority_level = self._determine_priority(text_lower)
        
        # Calculate score (0-100)
        score = {
            'urgent': 100,
            'high': 75,
            'medium': 50,
            'low': 25
        }.get(priority_level, 50)
        
        # Find reasoning
        reasoning = self._get_priority_reasoning(text_lower, priority_level)
        
        return {
            'level': priority_level,
            'score': score,
            'reasoning': reasoning
        }
    
    def _determine_priority(self, text: str) -> str:
        """Internal method to determine priority"""
        # Check for urgent keywords
        for keyword in self.urgency_keywords.get('urgent', []):
            if keyword in text:
                return 'urgent'
        
        # Check for high priority
        for keyword in self.urgency_keywords.get('high', []):
            if keyword in text:
                return 'high'
        
        # Check for medium priority
        for keyword in self.urgency_keywords.get('medium', []):
            if keyword in text:
                return 'medium'
        
        return 'low'
    
    def _get_priority_reasoning(self, text: str, priority: str) -> str:
        """Get reasoning for priority assignment"""
        reasoning_map = {
            'urgent': 'Contains emergency keywords indicating immediate action required',
            'high': 'Indicates a serious issue requiring prompt attention',
            'medium': 'Standard civic issue requiring resolution',
            'low': 'General maintenance request'
        }
        return reasoning_map.get(priority, 'Standard priority')
