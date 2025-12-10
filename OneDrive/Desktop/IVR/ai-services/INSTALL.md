# AI Services - Python dependencies installation guide

## Prerequisites
This file lists all Python packages required for CitySamadhan AI services.

## Installation Instructions

### Option 1: Install all dependencies
```bash
pip install -r requirements.txt
```

### Option 2: Install packages individually

#### Core Framework
```bash
pip install fastapi==0.108.0
pip install uvicorn==0.25.0
pip install python-multipart==0.0.6
pip install pydantic==2.5.2
```

#### Speech Recognition
```bash
pip install google-cloud-speech==2.23.0
pip install SpeechRecognition==3.10.1
pip install pydub==0.25.1
```

#### NLP & ML
```bash
pip install transformers==4.36.0
pip install torch==2.1.1
pip install scikit-learn==1.3.2
pip install numpy==1.26.2
pip install pandas==2.1.4
```

#### spaCy (NLP)
```bash
pip install spacy==3.7.2
python -m spacy download en_core_web_sm
```

#### Translation
```bash
pip install googletrans==4.0.0rc1
pip install langdetect==1.0.9
```

#### Text-to-Speech
```bash
pip install gTTS==2.5.0
pip install azure-cognitiveservices-speech==1.34.0
```

#### Utilities
```bash
pip install python-dotenv==1.0.0
pip install requests==2.31.0
pip install aiofiles==23.2.1
```

## Notes

- Import errors in VSCode are expected if packages are not installed
- These packages will be installed when you run the AI service
- For development, create a virtual environment first:
  ```bash
  python -m venv venv
  source venv/bin/activate  # On Windows: venv\Scripts\activate
  pip install -r requirements.txt
  ```

## Troubleshooting

If you encounter import errors:
1. Ensure you're in a virtual environment
2. Run: `pip install -r requirements.txt`
3. Reload VSCode window
4. Select the correct Python interpreter in VSCode
