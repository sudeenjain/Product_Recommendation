<div align="center">
  <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" alt="Status Badge"/>
  <h1 align="center">NeuralCart</h1>
  <p align="center">
    <strong>The Future of AI-Powered, Verbatim Product Recommendations.</strong>
  </p>
</div>

---

## 🚀 Overview

**NeuralCart** is a modern, high-performance product recommendation engine that bypasses traditional algorithmic bias and stale static data vectors. Instead, NeuralCart directly hooks into the Live Amazon API infrastructure (via Apify) to extract, analyze, and render authentic customer reviews utilizing advanced Neural Analysis architecture.

It provides an incredibly fast, securely-authenticated dashboard for users to search for specific product categories, parse verbatim pros and cons instantly, and directly route checkout traffic securely to authentic Amazon vendors.

## ✨ Core Features

*   **Live Data Synchronization**: Fetches 100% authentic, real-time product catalogs, pricing, and verbatim reviews securely via the Apify Amazon scraping infrastructure.
*   **Deep Neural Profiling**: Deconstructs hundreds of thousands of customer reviews to summarize true product sentiment, ignoring artificial inflation scores.
*   **Encrypted Authentication**: End-to-end encrypted user authentication utilizing active Google OAuth flows.
*   **Cinematic UI Experience**: A custom-engineered, ultra-smooth Framer Motion viewport rendering engine modeled after elite SaaS platforms like Vercel and Apple. Includes interactive trace physics.
*   **Smart Search & Autocomplete**: Advanced predictive search indexing mapping natively to product schemas.
*   **Direct Procurement Hooks**: One-click Amazon redirection links integrated securely directly into the product analysis UI.

## 🛠 Technology Stack

*   **Frontend**: React (Vite), Framer Motion, Tailwind CSS / Advanced Glassmorphism.
*   **Backend**: Python, FastAPI, Uvicorn Native Asynchronous Server.
*   **Database & Auth**: Firebase / Google OAuth.
*   **Data Aggregation**: Apify API Payload Processing.

## ⚙️ Local Installation Guide

### 1. Clone the Repository
```bash
git clone https://github.com/sudeenjain/Product_Recommendation.git
cd Product_Recommendation
```

### 2. Configure Environment Variables
Create a securely hidden `.env` file in the root directory to store your private API keys.
```env
# Apify Token
APIFY_API_TOKEN=your_apify_token_here

# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

### 3. Initialize the Python Recommendation Backend
```bash
python -m venv venv
venv\Scripts\activate       # On Windows
pip install fastapi uvicorn requests pydantic
python -m uvicorn api.main:app --host 0.0.0.0 --port 8001
```

### 4. Initialize the React Dashboard
Open a new terminal session in the `frontend` directory.
```bash
cd frontend
npm install
npm run dev
```

Your system will then boot up and mount locally at `http://localhost:3000`.

---
*Developed by Sudeen Jain.*
