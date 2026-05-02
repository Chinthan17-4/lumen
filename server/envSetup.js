import dotenv from 'dotenv';

// Load env vars
dotenv.config();

// Ensure required environment variables exist to prevent startup crashes.
// This executes BEFORE any other module is evaluated.
process.env.OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'dummy_openai_key';
process.env.FIREBASE_PROJECT_ID = process.env.FIREBASE_PROJECT_ID || 'dummy_project_id';
process.env.FIREBASE_CLIENT_EMAIL = process.env.FIREBASE_CLIENT_EMAIL || 'dummy_client_email';
process.env.FIREBASE_PRIVATE_KEY = process.env.FIREBASE_PRIVATE_KEY || 'dummy_private_key';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'dummy_jwt_secret';
process.env.MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dummy_db';
