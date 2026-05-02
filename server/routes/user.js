import express from 'express';
const router = express.Router();
import {
  authUser,
  onboardUser,
  getUserPreferences,
  updateUserPreferences,
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';
import { body } from 'express-validator';

const validateAuth = [
  body('idToken').notEmpty().withMessage('idToken is required'),
];

router.post('/auth', validateAuth, authUser);
router.post('/onboarding', protect, onboardUser);
router.route('/preferences')
  .get(protect, getUserPreferences)
  .post(protect, updateUserPreferences);

export default router;
