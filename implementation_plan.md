# Implementation Plan - Fake-Free Job & Internship Platform

## Project Overview
A full-stack enterprise platform featuring AI-driven fraud detection to ensure safe job hunting for students and verified recruiting for employers.

## Technical Stack
- **Frontend**: React (Vite), Tailwind CSS, Framer Motion, Lucide React, Shadcn UI (inspired).
- **Backend**: Node.js, Express.js, JWT, Prisma (PostgreSQL).
- **AI Service**: Python, Flask/FastAPI, scikit-learn.

## Database Schema (Prisma)
- `User`: Roles (Admin, Employer, Student), Profile details.
- `Company`: Verification status, GSTIN, Docs.
- `Job`: Title, Description, Fraud Score, Status (Pending, Approved, Blocked).
- `Application`: Student-Job mapping.
- `FraudLog`: Logs of AI decisions.
- `ChatMessage`: AI Chat history.

## Development Phases

### Phase 1: Foundation (Backend & DB)
- [ ] Initialize Node.js backend.
- [ ] Set up Prisma schema and migrations.
- [ ] Implement Auth system (JWT).
- [ ] Create Role-based middleware.

### Phase 2: AI Service
- [ ] Initialize Python AI service.
- [ ] Implement fraud detection logic (TF-IDF + Logistic Regression).
- [ ] Create REST API endpoint for fraud scoring.

### Phase 3: Frontend Core
- [ ] Initialize Vite + React.
- [ ] Set up Tailwind CSS & Framer Motion.
- [ ] Implement Design System (Gradients, Glassmorphism).
- [ ] Create Public Pages (Landing, About, How it Works).

### Phase 4: Role-Based Dashboards
- [ ] **Admin**: Employer verification, fraud logs, statistics.
- [ ] **Employer**: Job posting, applicant management, verification status.
- [ ] **Student**: Job browsing, applications, message checker, AI chat.

### Phase 5: Integration & Polish
- [ ] Connect Frontend to Backend APIs.
- [ ] Integrate AI service with backend job posting.
- [ ] Add smooth transitions and animations.
- [ ] Final testing and debugging.

## Status Tracking
- **Current Phase**: Phase 1
- **Progress**: 0%
