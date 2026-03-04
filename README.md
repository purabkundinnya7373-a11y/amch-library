# AMCH Library Management System - Production Guide

This project is a professional-grade full-stack Library Management System designed specifically for institutional use at the **Assam Medical College and Hospital (AMCH)**.

## 🚀 Architecture
- **Backend**: Node.js, Express.js (REST API)
- **Frontend**: React (Vite), Framer Motion, Lucide Icons
- **Database**: MongoDB Atlas
- **Theme**: Institutional Navy Blue, White, and Gold

## 🚀 Production & Hardening Updates

This version of the AMCH Library System has been hardened for institutional deployment.

### 🛡 Security Features
- **Helmet**: Secured HTTP headers for protection against common web vulnerabilities.
- **Rate Limiting**: Throttles API requests to prevent brute-force attacks.
- **Mongo-Sanitize**: Protects against NoSQL injection.
- **Winston Logging**: Persistent audit trail of library activities in `backend/logs`.

### ⚙️ Environment Configuration
The system uses separate `.env` files for security:
- `.env.development`: For local testing (pre-configured).
- `.env.production`: Template for institutional server deployment (requires credentials).

### 📊 Administrative Utilities
- **Bulk Seeding**: Run `node utils/seed.js` to populate test data.
- **Data Export**: Admins can export Student records as **JSON** and Transaction history as **CSV**.
- **Safety Controls**: Restricted deletion of student profiles with active book issues.

## 🛠️ Setup Instructions

### 1. Backend Setup
```bash
cd backend
npm install
```
- Configure `.env.development` or `.env.production`.
- Start for testing: `npm run dev`
- Start for production: `npm start`

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 📖 System Workflow
1. **Dashboard**: Live analytics for books, students, and overdues.
2. **Registration**: Register students or import bulk lists from Excel.
3. **Safety**: Delete students only if they have returned all books.
4. **Export**: Use the Admin tab to download full library backups.

## 📝 Maintenance
- Regular backups of the MongoDB cluster are recommended.
- Environment variables should be managed via a secure vault for production (e.g., GitHub Secrets, Vercel Env).

---
*Developed for AMCH Institutional standards.*
