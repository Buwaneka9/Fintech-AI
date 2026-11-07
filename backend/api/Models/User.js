import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    profileImage: {
        type: String,
        default: '',
        maxlength: 1400000
    },
    // "user" for normal accounts, "admin" for the admin panel.
    // Existing users without this field are treated as "user" automatically.
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    bootstrapAdmin: {
        type: Boolean,
        default: false,
        select: false,
    },
    // Admins can block an account by setting this to false.
    isActive: {
        type: Boolean,
        default: true
    },
}, { timestamps: true });

UserSchema.index(
    { bootstrapAdmin: 1 },
    { unique: true, partialFilterExpression: { bootstrapAdmin: true } }
);

export default mongoose.model('User', UserSchema);
