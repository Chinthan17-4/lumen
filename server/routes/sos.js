import express from 'express';
const router = express.Router();
import { triggerSOS } from '../controllers/sosController.js';
import { protect } from '../middleware/auth.js';

router.post('/trigger', protect, triggerSOS);

export default router;
