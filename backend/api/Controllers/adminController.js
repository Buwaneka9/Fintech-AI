import mongoose from 'mongoose';
import User from '../Models/User.js';
import Expenses from '../Models/Expenses.js';
import Budget from '../Models/Budget.js';
import Income from '../Models/incomeModel.js';
import AdminInvitation from '../Models/AdminInvitation.js';
import AdminAuditLog from '../Models/AdminAuditLog.js';
import { generateInvitation } from '../services/adminInvitationService.js';

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const writeAuditLog = (entry) => AdminAuditLog.create(entry);

export const generateAdminInvitation = async (req, res) => {
    let invitation;
    try {
        const generated = await generateInvitation(req.user._id);
        invitation = generated.invitation;
        await writeAuditLog({
            actorId: req.user._id,
            action: 'invitation.generated',
            targetId: invitation._id,
            metadata: { expiresAt: invitation.expiresAt },
        });

        res.status(201).json({
            id: invitation._id,
            invitationCode: generated.code,
            expiresAt: invitation.expiresAt,
        });
    } catch (error) {
        if (invitation) {
            await AdminInvitation.updateOne(
                { _id: invitation._id, usedAt: null },
                { $set: { revokedAt: new Date() } }
            ).catch((cleanupError) => console.error('Could not revoke unreported invitation:', cleanupError));
        }
        console.error('Error generating admin invitation:', error);
        res.status(500).json({ message: 'Could not generate invitation' });
    }
};

export const listAdminInvitations = async (req, res) => {
    try {
        const now = new Date();
        const invitations = await AdminInvitation.find()
            .select('generatedBy expiresAt usedAt redeemedBy revokedAt createdAt')
            .populate('generatedBy', 'name email')
            .sort({ createdAt: -1 })
            .limit(200)
            .lean();

        res.status(200).json(invitations.map((invitation) => ({
            id: invitation._id,
            generatedBy: invitation.generatedBy,
            createdAt: invitation.createdAt,
            expiresAt: invitation.expiresAt,
            usedAt: invitation.usedAt,
            redeemedBy: invitation.redeemedBy,
            revokedAt: invitation.revokedAt,
            status: invitation.revokedAt
                ? 'revoked'
                : invitation.usedAt
                    ? 'used'
                    : invitation.expiresAt <= now
                        ? 'expired'
                        : 'unused',
        })));
    } catch (error) {
        console.error('Error listing admin invitations:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const revokeAdminInvitation = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose.isValidObjectId(id)) {
            return res.status(404).json({ message: 'Unused invitation not found' });
        }

        const invitation = await AdminInvitation.findOneAndUpdate(
            { _id: id, usedAt: null, revokedAt: null },
            { $set: { revokedAt: new Date() } },
            { new: true }
        ).select('_id');

        if (!invitation) {
            return res.status(404).json({ message: 'Unused invitation not found' });
        }

        await writeAuditLog({
            actorId: req.user._id,
            action: 'invitation.revoked',
            targetId: invitation._id,
        });

        res.status(200).json({ message: 'Invitation revoked' });
    } catch (error) {
        console.error('Error revoking admin invitation:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const getReports = async (req, res) => {
    try {
        const [expenses, incomes, budgets] = await Promise.all([
            Expenses.aggregate([{
                $group: {
                    _id: null,
                    count: { $sum: 1 },
                    totalAmount: { $sum: '$amount' },
                },
            }]),
            Income.aggregate([{
                $group: {
                    _id: null,
                    count: { $sum: 1 },
                    totalAmount: { $sum: '$amount' },
                },
            }]),
            Budget.aggregate([{
                $group: {
                    _id: null,
                    count: { $sum: 1 },
                    totalAmount: { $sum: '$amount' },
                },
            }]),
        ]);

        const summary = (records) => ({
            count: records[0]?.count || 0,
            totalAmount: records[0]?.totalAmount || 0,
        });

        res.status(200).json({
            generatedAt: new Date(),
            expenses: summary(expenses),
            incomes: summary(incomes),
            budgets: summary(budgets),
        });
    } catch (error) {
        console.error('Error generating admin reports:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// GET /api/admin/stats
export const getStats = async (req, res) => {
    try {
        const startOfMonth = new Date();
        startOfMonth.setDate(1);
        startOfMonth.setHours(0, 0, 0, 0);

        const [
            totalUsers,
            totalAdmins,
            blockedUsers,
            newThisMonth,
            recentUsers,
            expenseCount,
            incomeCount,
            budgetCount,
        ] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ role: 'admin' }),
            User.countDocuments({ isActive: false }),
            User.countDocuments({ createdAt: { $gte: startOfMonth } }),
            User.find().select('-password -profileImage -bootstrapAdmin').sort({ _id: -1 }).limit(5),
            Expenses.estimatedDocumentCount(),
            Income.estimatedDocumentCount(),
            Budget.estimatedDocumentCount(),
        ]);

        res.status(200).json({
            users: {
                total: totalUsers,
                admins: totalAdmins,
                regular: totalUsers - totalAdmins,
                blocked: blockedUsers,
                newThisMonth,
            },
            records: {
                expenses: expenseCount,
                incomes: incomeCount,
                budgets: budgetCount,
            },
            recentUsers,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// GET /api/admin/users?search=&role=&status=&page=1&limit=20
export const listUsers = async (req, res) => {
    try {
        const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
        const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
        const { search, role, status } = req.query;

        if (search !== undefined && typeof search !== 'string') {
            return res.status(400).json({ message: 'Search must be a string' });
        }
        if (role !== undefined && !['admin', 'user'].includes(role)) {
            return res.status(400).json({ message: 'Role filter must be "user" or "admin"' });
        }
        if (status !== undefined && !['active', 'blocked'].includes(status)) {
            return res.status(400).json({ message: 'Status filter must be "active" or "blocked"' });
        }

        const filter = {};

        if (search && search.trim()) {
            const pattern = new RegExp(escapeRegex(search.trim()), 'i');
            filter.$or = [{ name: pattern }, { email: pattern }];
        }
        if (role === 'admin') {
            filter.role = 'admin';
        } else if (role === 'user') {
            // Older accounts may not have a role saved yet, so "user" means "not admin".
            filter.role = { $ne: 'admin' };
        }
        if (status === 'blocked') {
            filter.isActive = false;
        } else if (status === 'active') {
            filter.isActive = { $ne: false };
        }

        const [users, total] = await Promise.all([
            User.find(filter)
                .select('-password -profileImage -bootstrapAdmin')
                .sort({ _id: -1 })
                .skip((page - 1) * limit)
                .limit(limit),
            User.countDocuments(filter),
        ]);

        res.status(200).json({
            users,
            total,
            page,
            pages: Math.max(Math.ceil(total / limit), 1),
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Loads the target user, or sends the error response and returns null.
const findTargetUser = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
        res.status(400).json({ message: 'Invalid user id' });
        return null;
    }

    const user = await User.findById(id).select('-password -profileImage +bootstrapAdmin');
    if (!user) {
        res.status(404).json({ message: 'User not found' });
        return null;
    }
    return user;
};

const isSelf = (req, user) => String(user._id) === String(req.user._id);
const safeUser = (user) => {
    const data = user.toObject();
    delete data.password;
    delete data.profileImage;
    delete data.bootstrapAdmin;
    return data;
};

// PATCH /api/admin/users/:id/role   body: { role: "user" | "admin" }
export const updateUserRole = async (req, res) => {
    try {
        const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
            ? req.body
            : {};
        const { role } = body;

        if (!['user', 'admin'].includes(role)) {
            return res.status(400).json({ message: 'Role must be "user" or "admin"' });
        }

        const user = await findTargetUser(req, res);
        if (!user) return;

        // Prevents the last admin from removing their own access.
        if (isSelf(req, user)) {
            return res.status(400).json({ message: 'You cannot change your own role' });
        }
        if (user.bootstrapAdmin && role !== 'admin') {
            return res.status(400).json({ message: 'The initial bootstrap administrator cannot be demoted' });
        }

        const previousRole = user.role || 'user';
        user.role = role;
        await user.save();

        await writeAuditLog({
            actorId: req.user._id,
            action: 'user.role_changed',
            targetId: user._id,
            metadata: { previousRole, role },
        });

        res.status(200).json({ message: 'Role updated', user: safeUser(user) });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// PATCH /api/admin/users/:id/status   body: { isActive: true | false }
export const updateUserStatus = async (req, res) => {
    try {
        const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
            ? req.body
            : {};
        const { isActive } = body;

        if (typeof isActive !== 'boolean') {
            return res.status(400).json({ message: '"isActive" must be true or false' });
        }

        const user = await findTargetUser(req, res);
        if (!user) return;

        if (isSelf(req, user)) {
            return res.status(400).json({ message: 'You cannot block your own account' });
        }
        if (user.bootstrapAdmin && !isActive) {
            return res.status(400).json({ message: 'The initial bootstrap administrator cannot be blocked' });
        }

        user.isActive = isActive;
        await user.save();

        await writeAuditLog({
            actorId: req.user._id,
            action: 'user.status_changed',
            targetId: user._id,
            metadata: { isActive },
        });

        res.status(200).json({
            message: isActive ? 'User unblocked' : 'User blocked',
            user: safeUser(user),
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// DELETE /api/admin/users/:id
export const deleteUser = async (req, res) => {
    try {
        const user = await findTargetUser(req, res);
        if (!user) return;

        if (isSelf(req, user)) {
            return res.status(400).json({ message: 'You cannot delete your own account' });
        }
        if (user.bootstrapAdmin) {
            return res.status(400).json({ message: 'The initial bootstrap administrator cannot be deleted' });
        }

        await user.deleteOne();
        await writeAuditLog({
            actorId: req.user._id,
            action: 'user.deleted',
            targetId: user._id,
        });

        res.status(200).json({ message: 'User deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
