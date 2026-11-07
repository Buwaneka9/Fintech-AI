import { createHash, randomBytes } from 'crypto';
import AdminInvitation from '../Models/AdminInvitation.js';

const INVITATION_LIFETIME_MS = 24 * 60 * 60 * 1000;

export const hashInvitationCode = (code) =>
    createHash('sha256').update(code, 'utf8').digest('hex');

export const generateInvitation = async (adminId) => {
    const code = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + INVITATION_LIFETIME_MS);
    const invitation = await AdminInvitation.create({
        codeHash: hashInvitationCode(code),
        generatedBy: adminId,
        expiresAt,
    });

    return { code, invitation };
};

export const redeemInvitation = (code, newAdminId) =>
    AdminInvitation.findOneAndUpdate(
        {
            codeHash: hashInvitationCode(code),
            usedAt: null,
            revokedAt: null,
            expiresAt: { $gt: new Date() },
        },
        {
            $set: {
                usedAt: new Date(),
                redeemedBy: newAdminId,
            },
        },
        { new: true }
    ).select('_id generatedBy');

export const releaseInvitationClaim = (invitationId, newAdminId) =>
    AdminInvitation.updateOne(
        { _id: invitationId, redeemedBy: newAdminId, usedAt: { $ne: null } },
        { $set: { usedAt: null, redeemedBy: null } }
    );
