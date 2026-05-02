import express from 'express';
const router = express.Router();
import { analyzeEmotion } from '../controllers/emotionController.js';
import { protect } from '../middleware/auth.js';

router.post('/analyze', protect, analyzeEmotion);

export default router;
