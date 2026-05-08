# Sui-Suto by Chandrima 🧵

> Premium AI-Powered Custom Tailoring & Ethnic Wear Platform

Built by **Ramesh Das**

---

## 🏗️ Architecture

| Service | Tech Stack | Port |
|---------|-----------|------|
| **Frontend** | React + Vite + Tailwind CSS + Framer Motion | 5173 |
| **Backend** | Node.js + Express + MongoDB + Mongoose | 5000 |
| **AI Service** | Python + FastAPI + LangChain + Groq | 8000 |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- MongoDB (local or Atlas)

### 1. Clone & Setup Environment
```bash
cp .env.example .env
# Edit .env with your API keys
```

### 2. Start Frontend
```bash
cd client
npm install
npm run dev
```

### 3. Start Backend
```bash
cd server
npm install
npm run dev
```

### 4. Start AI Service
```bash
cd ai-service
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

### Docker (Alternative)
```bash
docker-compose up -d
```

---

## 🎨 Features

### User Features
- 🏠 Premium animated homepage with 3D effects
- 🎨 Design gallery with filtering & favorites
- 📅 Multi-step consultation booking (with Jitsi Meet video)
- 📊 User dashboard with profile, measurements, orders
- 📦 7-step order tracking timeline
- 💳 Razorpay payment integration
- 🤖 AI chatbot (features, orders, payments, sizing)
- 🌙 Dark/Light mode
- 🇮🇳 Bengali/English language toggle
- 📱 Fully responsive (mobile-first)

### Auth System
- 📧 Register with email + mobile (both required, both unique)
- 🔑 Login with email OR mobile number
- 🔄 Password reset via email (Resend) or SMS (OTP)
- 👤 Profile: update name, photo, DOB (email/mobile locked)
- 📍 Multiple saved addresses for delivery

### Admin Features
- 📊 Analytics dashboard
- 📦 Order & appointment management
- 🤖 AI content generation (keywords → descriptions)
- 🎤 Voice-to-text for descriptions (Groq Whisper)
- 📦 Inventory management
- 📏 Customer measurements database

### AI Features
- 💬 Scoped chatbot (features/orders/payments/sizing only)
- ✍️ Content generation (descriptions, SEO, Bengali, hashtags)
- 🎤 Speech-to-text (Bengali + English)
- 👗 Design recommendation system

---

## 📁 Project Structure

```
/Sui-Suto
├── client/          # React Frontend
├── server/          # Express Backend
├── ai-service/      # Python FastAPI AI
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## 🔐 Environment Variables

See `.env.example` for all required variables including:
- MongoDB URI
- JWT Secret
- Cloudinary credentials
- Razorpay keys
- Groq API key
- Resend API key
- Twilio WhatsApp credentials

---

## 📄 License

© 2024 Sui-Suto by Chandrima. All rights reserved.

Built with ❤️ by **Ramesh Das**
