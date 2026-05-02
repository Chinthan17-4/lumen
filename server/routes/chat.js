import express from 'express';
const router = express.Router();
import { processChat } from '../controllers/chatController.js';
import { protect } from '../middleware/auth.js';

router.post('/', protect, processChat);

export default router;
