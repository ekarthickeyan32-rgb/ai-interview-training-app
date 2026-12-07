# 🚀 AGX – Anti-Gravity Experience System

AGX is a production-ready, AI-powered gravity simulation platform. It features a realistic 3D simulation engine, AI-driven motion insights, and a tiered monetization model.

## 🏗️ Architecture Overview

- **Frontend**: React 18, Tailwind CSS, Three.js (React Three Fiber), Framer Motion.
- **Backend**: Node.js, Express, MongoDB, Google OAuth 2.0.
- **AI Service**: Python FastAPI, Newtonian Motion Prediction Model.
- **Mobile**: Capacitor (Android Wrapper).
- **Payments**: Razorpay (India), Stripe (International).

---

## 🛠️ Setup & Installation

### 1. Backend (Node.js)
```bash
cd agx-backend
npm install
cp .env.example .env
npm run dev
```

### 2. Frontend (React)
```bash
cd agx-frontend
npm install
npm run dev
```

### 3. AI Service (Python)
```bash
cd agx-ai-service
pip install -r requirements.txt
python main.py
```

---

## 📱 Android Build Steps (Capacitor)

1. **Install Dependencies**:
   ```bash
   cd agx-frontend
   npm install @capacitor/core @capacitor/cli @capacitor/android
   ```
2. **Initialize & Build**:
   ```bash
   npx cap init AGX com.agx.system --web-dir dist
   npm run build
   ```
3. **Android Platform**:
   ```bash
   npx cap add android
   npx cap copy
   ```
4. **Permissions Configuration** (Set in `android/app/src/main/AndroidManifest.xml`):
   - `android.permission.INTERNET`
   - `android.permission.CAMERA` (Optional for AI scanning)
5. **Signed APK Generation**:
   - Open Android Studio: `npx cap open android`
   - Go to `Build > Generate Signed Bundle / APK`.
   - Select `APK` and use your keystore to sign.
   - Output will be in `app/release/app-release.apk`.

---

## 📊 Scale & Security
- **Rate Limiting**: Implemented via Express middleware.
- **Demo Limits**: Controlled via `simulationsCount` in User schema.
- **Aesthetic**: Premium Glassmorphism with smooth 3D visuals.

---

## Copyright & Commercial Licensing
Copyright (c) 2026 **E. Karthickeyan — Sivasakthi Stores** *(Built with assistance from Antigravity)*. All Rights Reserved.  
See [LICENSE](./LICENSE) for commercial licensing terms.
- **Email:** karthickeyan32@yahoo.co.in
- **Phone:** +91 9841979392
- **Address:** #18, Mounasamy Street, Ambattur, Chennai 600053, Tamil Nadu, India
