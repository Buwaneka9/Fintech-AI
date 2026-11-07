import mongoose from 'mongoose';

const adminAuditLogSchema = new mongoose.Schema({
    actorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    action: {
        type: String,
        required: true,
        enum: [
            'invitation.generated',
            'invitation.revoked',
            'invitation.redeemed',
            'user.role_changed',
            'user.status_changed',
            'user.deleted',
        ],
    },
    targetId: {
        type: mongoose.Schema.Types.ObjectId,
        default: null,
    },
    metadata: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
    },
}, { timestamps: true });

adminAuditLogSchema.index({ actorId:  1, createdAt: -1 });

export default mongoose.model('AdminAuditLog', adminAuditLogSchema);
