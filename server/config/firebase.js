import admin from "firebase-admin";
import { getFirestore } from 'firebase-admin/firestore';
import dotenv from 'dotenv';

dotenv.config();

try {
  // Sanitize the private key from env variables
  const privateKey = process.env.FIREBASE_PRIVATE_KEY
    // Replace escaped newlines, remove any surrounding quotes, and trim whitespace
    ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n').replace(/^"|"$/g, '').trim()
    : undefined;

  // Check if the private key is still a placeholder or genuinely missing
  const isPlaceholder = !privateKey || 
    privateKey.includes('YOUR_ACTUAL_PRIVATE_KEY') || 
    privateKey.includes('YOUR_PRIVATE_KEY_FROM_SERVICE_ACCOUNT_JSON');

  if (isPlaceholder) {
    console.warn('WARNING: FIREBASE_PRIVATE_KEY is missing or invalid. Firebase Admin features will be disabled.');
  } else {
    // Ensure we don't initialize multiple times
    if (admin.apps.length === 0) {
      admin.initializeApp({
        credential: admin.credential.cert({
          projectId: process.env.FIREBASE_PROJECT_ID,
          clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
          privateKey: privateKey,
        }),
      });
      console.log('Firebase Admin Initialized Successfully');
    }
  }
} catch (error) {
  console.error('Firebase Admin Initialization failed:', error.message);
}

// Initialize db only if an app was successfully created
let db;
if (admin.apps.length > 0) {
  db = getFirestore();
} else {
  // Provide a dummy proxy to prevent top-level import crashes, 
  // but it will throw if any method is actually called.
  db = new Proxy({}, {
    get: (target, prop) => {
      throw new Error(`Firebase Admin not initialized. Cannot access Firestore property "${String(prop)}". Please check your FIREBASE_PRIVATE_KEY in .env.`);
    }
  });
}

export default admin;
export { db };