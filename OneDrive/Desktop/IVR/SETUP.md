# CitySamadhan Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Python 3.9+
- MongoDB 5.0+
- Redis (optional)
- Git

---

## 📦 Backend Setup

### 1. Navigate to backend directory
```powershell
cd backend
```

### 2. Install dependencies
```powershell
npm install
```

### 3. Create environment file
```powershell
cp .env.example .env
```

### 4. Configure .env file
Edit `.env` with your credentials:
- MongoDB connection string
- Twilio credentials for IVR & SMS
- JWT secret
- Google Cloud credentials (for speech-to-text)

### 5. Start development server
```powershell
npm run dev
```

Backend will run on `http://localhost:5000`

---

## 🤖 AI Services Setup

### 1. Navigate to ai-services directory
```powershell
cd ai-services
```

### 2. Create virtual environment
```powershell
python -m venv venv
venv\Scripts\activate
```

### 3. Install Python dependencies
```powershell
pip install -r requirements.txt
```

### 4. Download spaCy model
```powershell
python -m spacy download en_core_web_sm
```

### 5. Start AI service
```powershell
python main.py
```

AI service will run on `http://localhost:8000`

---

## 📱 Mobile App Setup

### 1. Navigate to mobile app directory
```powershell
cd frontend\mobile-app
```

### 2. Install dependencies
```powershell
npm install
```

### 3. Install React Native CLI (if not installed)
```powershell
npm install -g react-native-cli
```

### 4. Run on Android
```powershell
npx react-native run-android
```

### 5. Run on iOS (Mac only)
```powershell
npx react-native run-ios
```

---

## 🖥️ Admin Dashboard Setup

### 1. Navigate to admin dashboard
```powershell
cd frontend\admin-dashboard
```

### 2. Install dependencies
```powershell
npm install
```

### 3. Start development server
```powershell
npm run dev
```

Dashboard will run on `http://localhost:3001`

---

## 🐳 Docker Setup (Recommended)

### 1. Install Docker Desktop
Download from: https://www.docker.com/products/docker-desktop

### 2. Start all services
```powershell
docker-compose up -d
```

This will start:
- MongoDB on port 27017
- Redis on port 6379
- Backend API on port 5000
- AI Service on port 8000
- Admin Dashboard on port 3001

### 3. View logs
```powershell
docker-compose logs -f
```

### 4. Stop services
```powershell
docker-compose down
```

---

## 🔧 Configuration

### Database
- **MongoDB**: Default connection at `mongodb://localhost:27017/citysamadhan`
- Run MongoDB locally or use MongoDB Atlas (cloud)

### Twilio (for IVR & SMS)
1. Sign up at https://www.twilio.com
2. Get Account SID, Auth Token, and Phone Number
3. Add to `.env` file

### Google Cloud (for Speech-to-Text)
1. Create project at https://console.cloud.google.com
2. Enable Speech-to-Text API
3. Download service account key
4. Set `GOOGLE_APPLICATION_CREDENTIALS` in `.env`

---

## 🧪 Testing

### Backend tests
```powershell
cd backend
npm test
```

### Python tests
```powershell
cd ai-services
pytest
```

---

## 📝 Environment Variables

### Required Variables:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `TWILIO_ACCOUNT_SID` - Twilio account SID
- `TWILIO_AUTH_TOKEN` - Twilio auth token
- `TWILIO_PHONE_NUMBER` - Twilio phone number

### Optional Variables:
- `REDIS_HOST` - Redis host (default: localhost)
- `GOOGLE_APPLICATION_CREDENTIALS` - Path to Google Cloud credentials
- `AWS_ACCESS_KEY_ID` - AWS access key
- `AWS_SECRET_ACCESS_KEY` - AWS secret key

---

## 🐛 Troubleshooting

### Port already in use
```powershell
# Find process using port
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

### MongoDB connection error
- Ensure MongoDB is running
- Check connection string in `.env`
- For Windows, start MongoDB service

### Python import errors
- Activate virtual environment
- Reinstall packages: `pip install -r requirements.txt`
- Check Python version: `python --version`

### React Native build errors
- Clear cache: `npx react-native start --reset-cache`
- Clean build: `cd android && ./gradlew clean`

---

## 📚 Additional Resources

- [Backend API Documentation](./docs/api/README.md)
- [Database Schema](./docs/architecture/database-schema.md)
- [Deployment Guide](./docs/deployment/README.md)

---

## 🆘 Support

For issues and questions:
- GitHub Issues: [Create Issue](https://github.com/your-repo/issues)
- Email: support@citysamadhan.in
- Team Leader: rishidiwakar925@gmail.com

---

**Happy Coding! 🎉**
