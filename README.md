# Fake-Free Job & Internship Platform

An enterprise-grade platform that uses AI-driven fraud detection to eliminate fake job postings and protect students.

## 🚀 Getting Started

### 1. AI Fraud Detection Service (Python)
The brains of the platform.
```bash
cd ai_service
# (Optional) venv is already created
./venv/Scripts/python.exe app.py
```
*Runs on port 5001*

### 2. Frontend (React + Tailwind 4)
The stunning, animated user interface.
```bash
cd frontend
npm run dev
```
*Runs on port 5173*

### 3. Backend (Node.js + Express) - WIP
The core system for user and job management.
```bash
cd backend
npm run dev
```
*Runs on port 5000*

## ✨ Key Features
- **AI Message Checker**: Paste any message to check fraud probability.
- **Role-Based Dashboards**: Multi-layered access for Admin, Employer, and Student.
- **Verified Job Board**: Every listing shows an AI trust score.
- **Dynamic Animations**: Powered by Framer Motion for a premium SaaS feel.

## 🛠 Tech Stack
- **Frontend**: React, Vite, Tailwind CSS 4, Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express, Prisma (PostgreSQL READY).
- **AI**: Python, Flask, Scikit-learn (TF-IDF + Logistic Regression).
