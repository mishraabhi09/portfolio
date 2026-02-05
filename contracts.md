# API Contracts & Integration Plan

## Current Mock Data
- Mock data is in `/app/frontend/src/data/mock.js`
- Resume download URL is currently set to `/api/download-resume` (mock)
- Contact form submission is currently mocked in frontend only

## Backend Implementation Required

### 1. Resume Download API

**Endpoint:** `GET /api/download-resume`

**Purpose:** Serve the PDF resume file for download

**Implementation:**
- Store Abhinav's resume PDF in `/app/backend/static/` directory
- Create endpoint to serve the file with proper headers
- Set Content-Type: application/pdf
- Set Content-Disposition: attachment; filename="Abhinav_Mishra_Resume.pdf"

**Frontend Integration:**
- Update `handleDownloadResume()` function in Hero.jsx and Contact.jsx
- Change from `window.open()` to proper download with axios
- Add error handling for download failures

### 2. Contact Form API (Optional for MVP)

**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "subject": "string",
  "message": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully"
}
```

**Implementation:**
- Store contact messages in MongoDB
- Optional: Send email notification
- Return success/error response

**Frontend Integration:**
- Update `handleSubmit()` in Contact.jsx
- Add axios POST call to backend
- Handle loading states and errors

## File Changes Required

### Backend:
1. `/app/backend/server.py` - Add download-resume endpoint
2. `/app/backend/static/Abhinav_CV.pdf` - Store resume file
3. `/app/backend/server.py` - Add contact form endpoint (optional)

### Frontend:
1. `/app/frontend/src/components/Hero.jsx` - Update download handler
2. `/app/frontend/src/components/Contact.jsx` - Update download handler
3. `/app/frontend/src/components/Contact.jsx` - Update form submission (optional)

## Priority
1. ✅ Frontend with mock data - COMPLETED
2. 🔄 Resume download functionality - IN PROGRESS
3. ⏳ Contact form backend - OPTIONAL
