# CitySamadhan 🏙️🔊

**A Voice-First, AI-Powered Bridge Between Citizens and Government**

An AI-enabled, voice-first civic grievance platform that democratizes public service access—empowering every citizen, with or without smartphones or literacy, to report and resolve local issues through IVR, SMS, and smart automation, all connected to a real-time government dashboard for efficient tracking, accountability, and transparent resolution.

---

## 🎯 Vision

**"Empowering Every Citizen—One Call at a Time"**

Press a Number. Choose Your Language. Raise Your Voice.

---

## 👥 Team Information

**Team Name:** AlgoAvengers  
**Team ID:** Aaro-250377

### Team Members:
- **Team Leader:** Rishi (rishidiwakar925@gmail.com)
- **Member 1:** Hariraj Harsh Rawat (harirajharshrawat@gmail.com)
- **Member 2:** Anushka Choudhary (choudharyanushka085@gmail.com)
- **Member 3:** Himanshi Singh (himanshi11220909@gmail.com)

---

## 🔍 Problem Statement

In rural and underserved regions of India, citizens face recurring issues like:
- 💧 Water scarcity
- 🗑️ Garbage overflow
- 💡 Broken streetlights
- 🛣️ Unsafe roads

### Current Challenges:

India has multiple grievance platforms (CPGRAMS, UMANG, MyGov, state-level portals), but they suffer from:

- **Smartphone and internet dependency** - Not accessible to feature phone users
- **Complex interfaces** - Long forms, text-heavy, English-only
- **Low awareness** - Fragmented systems across states
- **Digital divide** - Rural and low-literacy users left behind

**Result:** Many grievances go unreported, remain unresolved, leading to declining public trust.

---

## 💡 Our Solution: CitySamadhan

### Key Taglines:

📞 **"Your Voice Becomes an Official Complaint"**  
Every call is recorded, converted into text using AI, tracked in real-time, and resolved transparently.

🌏 **"Empowering Every Citizen—One Call at a Time"**  
From villages to cities, CitySamadhan enables anyone with a basic phone to report civic issues and receive updates via SMS or voice.

---

## 🛠️ How It Works

### For Keypad/Feature Phone Users (IVR-based)

1. ☎️ Call toll-free number
2. 🌐 Select your language (Hindi, English, Bengali, Marathi, Tamil, Telugu, Gujarati, Kannada, Odia, Malayalam)
3. 🔢 Use numeric/voice prompts:
   - **Press 1:** File complaint
   - **Press 2:** Check status (e.g., "Work assigned", "Under Progress", "Done")
   - **Press 3:** Talk to support
4. 🎙️ Speak or type issue details
5. 📱 Receive complaint ID via SMS
6. 📬 Get status updates via SMS

### For Smartphone Users (Mobile App)

- 📸 Capture photo/video of the issue
- 🗣️ Add voice or text description in any supported language
- 📍 Auto-location tagging through GPS
- 📊 Live status tracking through visual progress tracker
- 🗺️ View nearby reported civic issues for community transparency

### For Local Authorities (Admin Dashboard)

- 🖥️ Centralized dashboard to view complaints by type, urgency, and location
- 👷 Assign tasks to field workers or municipal staff
- 🔄 Update status through app or desktop interface
- 📈 Generate actionable reports & analyze issue hotspots
- ⏱️ Ensure traceable resolution through timestamped logs

---

## 🚀 Advanced Features & Innovation

### 1. Voice-to-Text and Text-to-Voice Assistance
- 🎤 Converts voice complaints into text for official logs
- 🔊 Converts updates back into voice for low-literacy users
- 🌐 Multi-language availability (10 Indian languages)

### 2. Smart Prioritization using AI
- 🤖 NLP flags urgent complaints (e.g., "sewage overflow" > "street light")
- 🎯 Intelligent routing based on severity and impact

### 3. Geo-Tagging & Heatmaps
- 🗺️ Visual heatmaps help authorities identify problem areas
- 📍 Optimize resource allocation based on geographic patterns

### 4. Blockchain-backed Recordkeeping (Transparency Add-on)
- 🔐 Tamper-proof ledger logs complaints
- ✅ Ensures trust and transparency
- 📜 Immutable audit trail

### 5. API-Based Integration
- 🔌 Integrates with existing platforms (CPGRAMS, UMANG)
- 🔄 Works alongside current systems without replacement
- 📡 Modular architecture for easy expansion

---

## 🌟 Language Support

CitySamadhan supports **10 Indian languages**, making civic services accessible to everyone:

🇮🇳 Hindi | English | Bengali | Marathi | Tamil | Telugu | Gujarati | Kannada | Odia | Malayalam

---

## 📊 Impact & Scalability

### Social Impact 👥

- **Inclusive Participation:** Empowers citizens of all ages and literacy levels
- **Better Communities:** Cleaner, safer, better-maintained neighborhoods
- **Public Trust:** Transparent, real-time updates strengthen faith in government
- **Civic Responsibility:** Bridges gap between citizens and authorities

### Economic Impact 💰

- **Reduced Overhead:** Eliminates paper-based systems
- **Operational Efficiency:** Structured routing and centralized reporting
- **Resource Optimization:** Data-driven decision-making
- **Cost Savings:** Faster resolution, higher productivity

### Scalability 📈

- **Geographic:** From single district to nationwide deployment
- **Technology:** Works on feature phones and smartphones
- **Cultural:** Supports multiple languages and local structures
- **Integration:** Modular, API-based architecture for seamless expansion

---

## 🏗️ Project Structure

```
CitySamadhan/
├── backend/                    # Node.js/Express API server
│   ├── config/                # Database & environment config
│   ├── controllers/           # Request handlers
│   ├── models/                # Database schemas
│   ├── routes/                # API endpoints
│   ├── services/              # Business logic
│   │   ├── ivr/              # IVR service integration
│   │   ├── sms/              # SMS notification service
│   │   ├── ai/               # Voice-to-text, NLP
│   │   └── blockchain/       # Transparency ledger
│   └── middleware/            # Auth, validation, logging
│
├── frontend/
│   ├── mobile-app/           # React Native citizen app
│   ├── admin-dashboard/      # React admin panel
│   └── citizen-portal/       # Web interface
│
├── ai-services/              # Python ML/AI services
│   ├── voice-to-text/       # Speech recognition
│   ├── nlp-prioritization/  # Complaint classification
│   └── language-models/     # Multi-language support
│
├── infrastructure/           # Deployment configs
│   ├── docker/              # Containerization
│   ├── kubernetes/          # Orchestration
│   └── terraform/           # IaC for cloud resources
│
└── docs/                    # Documentation
    ├── api/                 # API documentation
    ├── architecture/        # System design
    └── user-guides/         # User manuals
```

---

## 🛠️ Tech Stack

### Backend
- Node.js / Express.js
- MongoDB / PostgreSQL
- Redis (caching)
- Twilio / Exotel (IVR & SMS)

### Frontend
- React Native (Mobile App)
- React.js (Admin Dashboard)
- Next.js (Citizen Portal)

### AI/ML
- Python (FastAPI)
- Google Speech-to-Text / Whisper
- spaCy / Hugging Face (NLP)
- TensorFlow / PyTorch

### DevOps
- Docker & Kubernetes
- AWS / Azure / GCP
- CI/CD: GitHub Actions / Jenkins

### Blockchain (Optional)
- Hyperledger Fabric / Ethereum

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- Python (v3.9+)
- MongoDB / PostgreSQL
- Docker (optional)

### Installation

1. Clone the repository
```bash
git clone https://github.com/AlgoAvengers/CitySamadhan.git
cd CitySamadhan
```

2. Install backend dependencies
```bash
cd backend
npm install
```

3. Install frontend dependencies
```bash
cd ../frontend/mobile-app
npm install

cd ../admin-dashboard
npm install
```

4. Set up environment variables
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. Run the application
```bash
# Backend
npm run dev

# Frontend
npm start
```

---

## 📱 Usage Examples

### Filing a Complaint via IVR
1. Call: 1800-XXX-XXXX
2. Select language: Press 1 for Hindi
3. Press 1 to file complaint
4. Speak: "Meri gali mein streetlight kharab hai"
5. Receive SMS with Complaint ID: #CS123456

### Checking Status
1. Call: 1800-XXX-XXXX
2. Press 2 for status
3. Enter Complaint ID: 123456
4. Hear: "Aapki complaint under progress hai"

---

## 🤝 Contributing

We welcome contributions from the community! Please read our [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 📞 Contact & Support

For queries and support, reach out to:
- **Email:** support@citysamadhan.in
- **Team Leader:** Rishi (rishidiwakar925@gmail.com)

---

## 🙏 Acknowledgments

Special thanks to:
- Municipal authorities for their cooperation
- Citizens who provided valuable feedback
- Open-source community for tools and libraries

---

**CitySamadhan: A Voice-First, AI-Powered Bridge Between Citizens and Government** 🌟

*Making civic participation truly universal and accessible to all.* ✊
