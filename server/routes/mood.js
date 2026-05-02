import express from 'express';
const router = express.Router();
import { logMood, getMoodHistory } from '../controllers/moodController.js';
import { protect } from '../middleware/auth.js';

router.route('/')
  .post(protect, logMood);

router.get('/history', protect, getMoodHistory);

export default router;
