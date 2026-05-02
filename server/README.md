# Mental Health AI Companion Backend

This is the production-ready backend for the Mental Health AI Companion web application.

## Tech Stack
- Node.js & Express.js
- MongoDB (Mongoose)
- Firebase Authentication
- JWT for session management
- OpenAI API for AI chat & emotion analysis

## Folder Structure
```text
/server
  /config         # DB & Firebase configuration
  /controllers    # Logic for API endpoints
  /middleware     # Auth and error handling middlewares
  /models         # Mongoose DB schemas
  /routes         # API routing
  .env.example    # Example environment variables
  package.json    # Project dependencies
  server.js       # Main application entry point
```

## Setup & Run Instructions

### 1. Install Dependencies
Make sure you have Node.js installed, then run:
```bash
cd server
npm install
```

### 2. Environment Variables
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in the required values in your new `.env` file:
   - `MONGO_URI`: Your MongoDB connection string.
   - `JWT_SECRET`: A secure random string for JWT generation.
   - `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`: Your Firebase Admin SDK credentials.
   - `OPENAI_API_KEY`: Your OpenAI API key for the AI companion.

### 3. Start the Server

**For Development (auto-restarts on changes):**
```bash
npm run dev
```

**For Production:**
```bash
npm start
```

## API Endpoints Overview

- **Auth & User**
  - `POST /api/user/auth`: Verify Firebase token and login/register.
  - `POST /api/user/onboarding`: Set initial user preferences (gender, mood baseline).
  - `GET /api/user/preferences`: Get user UI preferences.
  - `POST /api/user/preferences`: Update user UI preferences.

- **Privacy**
  - `POST /api/privacy/toggle`: Toggle privacy mode (prevents saving chat history).

- **Chat**
  - `POST /api/chat`: Send a message to the AI companion and receive a reply.

- **SOS**
  - `POST /api/sos/trigger`: Trigger an SOS event and get helpline numbers.

- **Emotion & Mood**
  - `POST /api/emotion/analyze`: Analyze text and detect the primary emotion.
  - `POST /api/mood`: Log a daily mood.
  - `GET /api/mood/history`: Retrieve mood history.
