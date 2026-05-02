import express from 'express';
const router = express.Router();
import { togglePrivacy } from '../controllers/privacyController.js';
import { protect } from '../middleware/auth.js';

router.post('/toggle', protect, togglePrivacy);

export default router;
