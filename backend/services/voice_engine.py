"""Voice and multilingual processing engine"""
from typing import Dict, Optional, BinaryIO
import json
import random
from config import settings


class VoiceEngine:
    """Handle speech-to-text and translation"""

    def __init__(self):
        """Initialize voice engine"""
        self.use_mock = True  # For hackathon, use mock implementations
        self.supported_languages = ["en", "hi", "ta", "te", "kn", "ml", "bn", "mr"]

    def transcribe_audio(
        self, audio_data: BinaryIO, language: Optional[str] = None
    ) -> Dict:
        """
        Transcribe audio using Whisper

        Returns: {
            "text": str,
            "language": str,
            "confidence": float,
            "duration": float
        }
        """

        if self.use_mock:
            return self._mock_transcribe(language)

        # Real Whisper API call would go here
        return self._mock_transcribe(language)

    def translate_text(
        self, text: str, source_lang: str, target_lang: str = "en"
    ) -> Dict:
        """
        Translate text using Bhashini API

        Returns: {
            "translated_text": str,
            "source_language": str,
            "target_language": str,
            "confidence": float
        }
        """

        if self.use_mock:
            return self._mock_translate(text, source_lang, target_lang)

        # Real Bhashini API call would go here
        return self._mock_translate(text, source_lang, target_lang)

    def detect_language(self, text: str) -> str:
        """Detect language of text"""

        # Simple mock detection based on keywords
        hindi_keywords = ["हूँ", "है", "का", "की", "दर्द", "बुखार"]
        tamil_keywords = ["ஆகும்", "இருக்கிறது", "வலி"]
        telugu_keywords = ["ఉంది", "ఉన్నాయి", "నొప్పి"]

        text_lower = text.lower()

        for keyword in hindi_keywords:
            if keyword in text:
                return "hi"
        for keyword in tamil_keywords:
            if keyword in text:
                return "ta"
        for keyword in telugu_keywords:
            if keyword in text:
                return "te"

        return "en"  # Default to English

    def _mock_transcribe(self, language: Optional[str] = None) -> Dict:
        """Mock speech-to-text transcription"""

        # Sample transcriptions for different languages
        sample_transcriptions = {
            "en": [
                "I have severe chest pain radiating to my left arm",
                "I have high fever and cough for 3 days",
                "I have a severe headache and dizziness",
                "I have severe abdominal pain",
            ],
            "hi": [
                "मुझे सीने में तेज दर्द है, बाएं हाथ में जा रहा है",
                "मुझे 3 दिन से बुखार और खांसी है",
                "मुझे भयंकर सिरदर्द और चक्कर आ रहे हैं",
                "मुझे पेट में तेज दर्द है",
            ],
            "ta": [
                "என்று மார்பில் கடுமையான வலி இருக்கிறது",
                "என்றுக்கு 3 நாட்களாக காய்ச்சல் மற்றும் இருமல் உள்ளது",
                "என்றுக்கு கடுமையான தலைவலி மற்றும் தலைசுற்றல் உள்ளது",
                "என்றுக்கு வயிற்றில் கடுமையான வலி உள்ளது",
            ],
        }

        detected_lang = language or "en"
        transcriptions = sample_transcriptions.get(detected_lang, sample_transcriptions["en"])
        transcription = random.choice(transcriptions)

        return {
            "text": transcription,
            "language": detected_lang,
            "confidence": 0.90 + random.random() * 0.09,  # 0.90-0.99
            "duration": random.uniform(15, 60),  # seconds
        }

    def _mock_translate(
        self, text: str, source_lang: str, target_lang: str = "en"
    ) -> Dict:
        """Mock translation using Bhashini"""

        # Simple translation mapping for demo
        translations = {
            ("hi", "en"): {
                "मुझे सीने में तेज दर्द है, बाएं हाथ में जा रहा है": "I have severe chest pain radiating to my left arm",
                "मुझे 3 दिन से बुखार और खांसी है": "I have high fever and cough for 3 days",
                "मुझे भयंकर सिरदर्द और चक्कर आ रहे हैं": "I have severe headache and dizziness",
                "मुझे पेट में तेज दर्द है": "I have severe abdominal pain",
            },
            ("ta", "en"): {
                "என்று மார்பில் கடுமையான வலி இருக்கிறது": "I have severe chest pain",
                "என்றுக்கு 3 நாட்களாக காய்ச்சல் மற்றும் இருமல் உள்ளது": "I have high fever and cough for 3 days",
                "என்றுக்கு கடுமையான தலைவலி மற்றும் தலைசுற்றல் உள்ளது": "I have severe headache and dizziness",
                "என்றுக்கு வயிற்றில் கடுமையான வலி உள்ளது": "I have severe abdominal pain",
            },
        }

        # Try exact translation, fallback to pass-through
        key = (source_lang, target_lang)
        if key in translations and text in translations[key]:
            translated = translations[key][text]
        elif source_lang == target_lang:
            translated = text
        else:
            # Simple fallback: just clean up the text
            translated = text

        return {
            "translated_text": translated,
            "source_language": source_lang,
            "target_language": target_lang,
            "confidence": 0.85 + random.random() * 0.14,  # 0.85-0.99
        }
