import express from 'express';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import {
    getStats,
    getReports,
    generateAdminInvitation,
    listAdminInvitations,
    revokeAdminInvitation,
    listUsers,
    updateUserRole,
    updateUserStatus,
    deleteUser,
} from '../Controllers/adminController.js';
import { adminInvitationRateLimit } from '../middleware/rateLimit.js';

const router = express.Router();

// Every route in this file needs a logged-in admin.
router.use(requireAuth, requireAdmin);

router.post('/generate-invitation', adminInvitationRateLimit, generateAdminInvitation);
router.get('/invitations', listAdminInvitations);
router.delete('/invitations/:id', revokeAdminInvitation);
router.get('/dashboard', getStats);
router.get('/stats', getStats);
router.get('/reports', getReports);
router.get('/users', listUsers);
router.patch('/users/:id/role', updateUserRole);
router.patch('/users/:id/status', updateUserStatus);
router.delete('/users/:id', deleteUser);

export default router;
