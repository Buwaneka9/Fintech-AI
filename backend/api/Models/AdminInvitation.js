import mongoose from 'mongoose';

const adminInvitationSchema = new mongoose.Schema({
    codeHash: {
        type: String,
        required: true,
        select: false,
    },
    generatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    expiresAt: {
        type: Date,
        required: true,
    },
    usedAt: {
        type: Date,
        default: null,
    },
    redeemedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        default: null,
    },
    revokedAt: {
        type: Date,
        default: null,
    },
}, { timestamps: true });

adminInvitationSchema.index({ codeHash: 1 }, { unique: true });
adminInvitationSchema.index({ generatedBy: 1, createdAt: -1 });
adminInvitationSchema.index({ expiresAt: 1 });

export default mongoose.model('AdminInvitation', adminInvitationSchema);
