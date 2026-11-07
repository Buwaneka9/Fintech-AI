import express from 'express';
import { loginUser, registerUser, registerAdmin, getMe, updateProfileImage } from '../Controllers/UserController.js';
import { requireAuth } from '../middleware/auth.js';
import { loginRateLimit, registrationRateLimit, invitationRateLimit } from '../middleware/rateLimit.js';

const router = express.Router();

router.post('/register', registrationRateLimit, registerUser);
router.post('/register-admin', invitationRateLimit, registerAdmin);
router.post('/login', loginRateLimit, loginUser);
router.get('/me', requireAuth, getMe);
router.patch('/me/profile-image', requireAuth, updateProfileImage);

export default router;
