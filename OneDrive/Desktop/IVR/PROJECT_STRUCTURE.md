# CitySamadhan Project Structure

## 📁 Directory Overview

```
CitySamadhan/
│
├── 📄 README.md                     # Main project documentation
├── 📄 .gitignore                    # Git ignore rules
├── 📄 LICENSE                       # MIT License
│
├── 📂 backend/                      # Node.js Backend API
│   ├── 📄 server.js                # Main server file
│   ├── 📄 package.json             # Dependencies
│   ├── 📄 .env.example             # Environment variables template
│   │
│   ├── 📂 config/                  # Configuration files
│   │   ├── database.js             # MongoDB connection
│   │   └── logger.js               # Winston logger setup
│   │
│   ├── 📂 models/                  # Database schemas
│   │   ├── Complaint.model.js      # Complaint schema
│   │   └── User.model.js           # User schema
│   │
│   ├── 📂 controllers/             # Request handlers
│   │   ├── ivr.controller.js       # IVR call handling
│   │   ├── complaint.controller.js # Complaint CRUD
│   │   ├── auth.controller.js      # Authentication
│   │   ├── admin.controller.js     # Admin operations
│   │   └── dashboard.controller.js # Dashboard data
│   │
│   ├── 📂 routes/                  # API routes
│   │   ├── ivr.routes.js
│   │   ├── complaint.routes.js
│   │   ├── auth.routes.js
│   │   ├── admin.routes.js
│   │   ├── user.routes.js
│   │   ├── sms.routes.js
│   │   └── dashboard.routes.js
│   │
│   ├── 📂 middleware/              # Express middleware
│   │   ├── auth.js                 # JWT authentication
│   │   ├── upload.js               # File upload (Multer)
│   │   └── errorHandler.js         # Error handling
│   │
│   ├── 📂 services/                # Business logic
│   │   ├── 📂 ivr/                # IVR service
│   │   ├── 📂 sms/                # SMS notifications
│   │   ├── 📂 ai/                 # AI service integration
│   │   └── 📂 blockchain/         # Blockchain ledger
│   │
│   └── 📂 logs/                    # Application logs
│
├── 📂 frontend/                     # Frontend Applications
│   │
│   ├── 📂 mobile-app/              # React Native Mobile App
│   │   ├── 📄 App.js               # Main app component
│   │   ├── 📄 package.json
│   │   ├── 📂 src/
│   │   │   ├── 📂 screens/        # App screens
│   │   │   ├── 📂 components/     # Reusable components
│   │   │   ├── 📂 navigation/     # Navigation setup
│   │   │   ├── 📂 services/       # API services
│   │   │   └── 📂 utils/          # Utilities
│   │   └── 📂 assets/             # Images, fonts, etc.
│   │
│   ├── 📂 admin-dashboard/         # Next.js Admin Dashboard
│   │   ├── 📄 package.json
│   │   ├── 📂 pages/              # Next.js pages
│   │   │   └── index.js           # Dashboard home
│   │   ├── 📂 components/         # React components
│   │   ├── 📂 styles/             # CSS/SCSS files
│   │   └── 📂 public/             # Static assets
│   │
│   └── 📂 citizen-portal/          # Web Portal for Citizens
│       ├── 📄 package.json
│       ├── 📂 src/
│       └── 📂 public/
│
├── 📂 ai-services/                  # Python AI/ML Services
│   ├── 📄 main.py                  # FastAPI application
│   ├── 📄 requirements.txt         # Python dependencies
│   ├── 📄 .env.example
│   │
│   ├── 📂 services/                # AI services
│   │   ├── voice_to_text.py       # Speech-to-text
│   │   ├── nlp_classifier.py      # NLP categorization
│   │   └── translator.py          # Multi-language translation
│   │
│   ├── 📂 models/                  # ML models
│   └── 📂 utils/                   # Helper functions
│
├── 📂 infrastructure/               # Deployment & DevOps
│   │
│   ├── 📂 docker/                  # Docker configurations
│   │   ├── Dockerfile.backend
│   │   ├── Dockerfile.ai
│   │   └── docker-compose.yml
│   │
│   ├── 📂 kubernetes/              # K8s manifests
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   └── ingress.yaml
│   │
│   └── 📂 terraform/               # Infrastructure as Code
│       ├── main.tf
│       ├── variables.tf
│       └── outputs.tf
│
├── 📂 docs/                         # Documentation
│   ├── 📂 api/                     # API documentation
│   │   └── swagger.yaml
│   ├── 📂 architecture/            # System architecture
│   │   └── system-design.md
│   ├── 📂 user-guides/             # User manuals
│   └── 📂 deployment/              # Deployment guides
│
└── 📂 scripts/                      # Utility scripts
    ├── setup.sh                    # Setup script
    ├── seed-database.js            # Database seeding
    └── deploy.sh                   # Deployment script
```

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

### AI Services Setup
```bash
cd ai-services
pip install -r requirements.txt
cp .env.example .env
# Edit .env with API keys
python main.py
```

### Mobile App Setup
```bash
cd frontend/mobile-app
npm install
npx react-native run-android
# or
npx react-native run-ios
```

### Admin Dashboard Setup
```bash
cd frontend/admin-dashboard
npm install
npm run dev
```

## 📚 Key Features by Component

### Backend
- ✅ IVR integration (Twilio/Exotel)
- ✅ RESTful API with Express.js
- ✅ MongoDB/PostgreSQL database
- ✅ JWT authentication
- ✅ SMS notifications
- ✅ File upload handling
- ✅ Real-time updates (Socket.io)

### AI Services
- ✅ Voice-to-text (10 languages)
- ✅ NLP-based categorization
- ✅ Priority classification
- ✅ Multi-language translation
- ✅ Text-to-speech for IVR

### Mobile App
- ✅ File complaints with photo/video
- ✅ Voice recording
- ✅ GPS location tagging
- ✅ Track complaint status
- ✅ View nearby issues
- ✅ Multi-language support

### Admin Dashboard
- ✅ Real-time complaint dashboard
- ✅ Complaint management
- ✅ User management
- ✅ Analytics & reports
- ✅ Heat maps
- ✅ Task assignment

## 🔗 Integration Points

1. **Backend ↔ AI Services**: REST API calls for voice transcription and NLP
2. **Mobile App ↔ Backend**: REST API for all operations
3. **Admin Dashboard ↔ Backend**: REST API + WebSockets for real-time updates
4. **IVR System ↔ Backend**: Webhooks for call handling
5. **SMS Gateway ↔ Backend**: API integration for notifications

## 📦 Technology Stack Summary

| Component | Technologies |
|-----------|-------------|
| Backend | Node.js, Express, MongoDB, Redis |
| Frontend | React Native, Next.js, React |
| AI/ML | Python, FastAPI, Google Speech API, spaCy |
| DevOps | Docker, Kubernetes, Terraform |
| Cloud | AWS/Azure/GCP |
| IVR | Twilio/Exotel |
| SMS | Twilio/MSG91 |
