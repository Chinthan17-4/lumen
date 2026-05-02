// Import envSetup first so variables are loaded before other modules are evaluated
import './envSetup.js';

// Fix for MongoDB Atlas connectivity issues in Node 18+ 
// Forces DNS to resolve IPv4 first, bypassing some IPv6 resolution bugs
import dns from 'node:dns';
dns.setDefaultResultOrder('ipv4first');

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import errorHandler from './middleware/error.js';

// Load routes
import userRoutes from './routes/user.js';
import privacyRoutes from './routes/privacy.js';
import chatRoutes from './routes/chat.js';
import sosRoutes from './routes/sos.js';
import emotionRoutes from './routes/emotion.js';
import moodRoutes from './routes/mood.js';

// MongoDB has been replaced with Firebase Firestore

const app = express();

// Security Middlewares
app.use(helmet({
  contentSecurityPolicy: process.env.NODE_ENV === 'production' ? undefined : false,
  crossOriginEmbedderPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// CORS configuration
app.use(cors());

// Body parser
app.use(express.json());

// Routes
app.use('/api/user', userRoutes);
app.use('/api/privacy', privacyRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/sos', sosRoutes);
app.use('/api/emotion', emotionRoutes);
app.use('/api/mood', moodRoutes);

// Central Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
