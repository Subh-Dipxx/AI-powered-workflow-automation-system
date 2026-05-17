# Manufacturing Ops Document Digitization Platform

A full-stack prototype that digitizes handwritten or semi-structured manufacturing documents into structured operational records with OCR, AI-assisted field extraction, validation, and analytics.

## Features
- JWT authentication with role-based access (admin, reviewer, operator)
- Drag-and-drop uploads for images and PDFs
- OCR + AI extraction pipeline with per-field confidence scores
- Validation rules and review workflow with alerts
- Searchable record history with CSV export
- Analytics dashboard with production charts
- Audit logging and document status tracking
- Optional dark mode

## Architecture Overview
- Frontend: React + Vite + Tailwind + React Router + Axios + Recharts + React Hook Form
- Backend: Node.js + Express + MongoDB + Mongoose + Multer + JWT
- AI/OCR: Tesseract.js and pdf-parse for OCR, OpenAI-compatible LLM for structured extraction

Data flow:
1. Upload document to backend storage.
2. OCR extracts raw text.
3. AI parser transforms OCR text into structured JSON with confidence scores.
4. Validation service flags issues and warnings.
5. Reviewer edits and confirms final record.

## Folder Structure
- frontend/: React client
- backend/: Express API
- .env.example: environment variables for both services

## Setup Instructions
### Prerequisites
- Node.js 18+
- MongoDB Atlas database

### Backend
1. Copy .env.example to .env and fill values.
2. Install dependencies:
   - `cd backend`
   - `npm install`
3. Start backend:
   - `npm run dev`

### Frontend
1. Copy .env.example to frontend/.env and keep `VITE_API_URL` set.
2. Install dependencies:
   - `cd frontend`
   - `npm install`
3. Start frontend:
   - `npm run dev`

## Environment Variables
See .env.example for all required values.

## API Endpoints
- Auth: POST /api/auth/register, POST /api/auth/login
- Documents: POST /api/documents/upload, GET /api/documents, GET /api/documents/:id
- Extraction: POST /api/extract/:documentId
- Records: GET /api/records, GET /api/records/search, GET /api/records/:id, PUT /api/records/:id/review
- Dashboard: GET /api/dashboard/stats

## Validation Rules
- Mandatory fields required
- Shift must be A/B/C
- Machine format: MACH-001
- Quantity must be >= 0; > 10000 triggers warning
- Duplicate work order detection
- Invalid dates flagged

## Deployment Notes
- Frontend: deploy frontend/ to Vercel with `VITE_API_URL` pointing to the backend.
- Backend: deploy backend/ to Render or Railway, set environment variables from .env.
- Database: use MongoDB Atlas and set MONGO_URI.

## AI Workflow Summary
The AI extraction module prompts an OpenAI-compatible model to output structured JSON with confidence scores. If no API key is provided, a heuristic parser extracts values using regex patterns as a fallback.

## Assumptions and Tradeoffs
- OCR for PDFs uses text extraction via pdf-parse; scanned PDFs should be converted to images for best results.
- AI extraction is optional; heuristic fallback supports offline use.
- Date values are stored as strings to preserve original formats.
