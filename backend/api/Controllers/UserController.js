import User from '../Models/User.js';
import AdminAuditLog from '../Models/AdminAuditLog.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { redeemInvitation, releaseInvitationClaim } from '../services/adminInvitationService.js';

const validateRegistration = ({ name, email, password }) => {
    if (typeof name !== 'string' || !name.trim() || name.trim().length > 100) {
        return 'Name is required and must be 100 characters or fewer';
    }
    if (typeof email !== 'string' || email.trim().length > 254 ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return 'A valid email address is required';
    }
    if (typeof password !== 'string' || password.length < 8 ||
        Buffer.byteLength(password, 'utf8') > 72) {
        return 'Password must be between 8 and 72 bytes';
    }
    return null;
};

const createUser = async ({ name, email, password, role }) => {
    const newUser = new User({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: await bcrypt.hash(password, 10),
        role,
    });
    await newUser.save();
    return newUser;
};

const registerUser = async (req, res) => {
    try {
        const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
            ? req.body
            : {};
        const { name, email, password } = body;
        const validationError = validateRegistration({ name, email, password });
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        if (body.accountType === 'admin') {
            return res.status(400).json({ message: 'Use the administrator invitation registration endpoint' });
        }
        if (body.accountType !== undefined && body.accountType !== 'user') {
            return res.status(400).json({ message: 'Account type must be "user"' });
        }
        if (body.role === 'admin') {
            return res.status(403).json({ message: 'Administrator accounts require a valid invitation' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Public registration never uses a client-supplied role.
        await createUser({ name, email: normalizedEmail, password, role: 'user' });

        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'User already exists' });
        }
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const registerAdmin = async (req, res) => {
    let invitation;
    let newAdmin;
    try {
        const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
            ? req.body
            : {};
        const { name, email, password, invitationCode } = body;
        const validationError = validateRegistration({ name, email, password });
        if (validationError) {
            return res.status(400).json({ message: validationError });
        }
        if (typeof invitationCode !== 'string' || !/^[A-Za-z0-9_-]{43}$/.test(invitationCode)) {
            return res.status(400).json({ message: 'A valid administrator invitation code is required' });
        }

        const normalizedEmail = email.trim().toLowerCase();
        if (await User.exists({ email: normalizedEmail })) {
            return res.status(400).json({ message: 'User already exists' });
        }

        newAdmin = new User({
            name: name.trim(),
            email: normalizedEmail,
            password: await bcrypt.hash(password, 10),
            role: 'admin',
        });

        // The atomic update claims an invitation once; parallel requests cannot both match it.
        invitation = await redeemInvitation(invitationCode, newAdmin._id);
        if (!invitation) {
            return res.status(403).json({ message: 'Invitation is invalid, expired, revoked, or already used' });
        }

        try {
            await newAdmin.save();
        } catch (error) {
            await releaseInvitationClaim(invitation._id, newAdmin._id);
            if (error.code === 11000) {
                return res.status(400).json({ message: 'User already exists' });
            }
            throw error;
        }

        try {
            await AdminAuditLog.create({
                actorId: newAdmin._id,
                action: 'invitation.redeemed',
                targetId: newAdmin._id,
                metadata: { invitationId: invitation._id, generatedBy: invitation.generatedBy },
            });
        } catch (error) {
            await newAdmin.deleteOne();
            await releaseInvitationClaim(invitation._id, newAdmin._id);
            throw error;
        }

        res.status(201).json({ message: 'Administrator account registered successfully' });
    } catch (error) {
        console.error('Error registering administrator:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const loginUser = async (req, res) => {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body)
        ? req.body
        : {};
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const { password } = body;

    try {
        if (!email || typeof password !== 'string') {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        if (user.isActive === false) {
            return res.status(403).json({ message: 'This account has been blocked. Please contact an administrator.' });
        }

        const role = user.role === 'admin' ? 'admin' : 'user';

        const token = jwt.sign({ userId: user._id, role }, process.env.JWT_SECRET, {
            expiresIn: '1h',
        });

        res.status(200).json({
            token,
            userId: user._id,
            role,
            name: user.name,
            message: 'Login successful',
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Returns the current user's profile fields without loading the photo on every authenticated request.
export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('name email role profileImage');
        if (!user) {
            return res.status(404).json({ message: 'Account no longer exists' });
        }
        res.status(200).json({ user });
    } catch (error) {
        console.error('Error fetching current user:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export const updateProfileImage = async (req, res) => {
    const { profileImage } = req.body;
    if (profileImage === '') {
        try {
            const user = await User.findByIdAndUpdate(
                req.user._id,
                { $unset: { profileImage: 1 } },
                { new: true, runValidators: true }
            ).select('-password -profileImage');

            if (!user) {
                return res.status(404).json({ message: 'Account no longer exists' });
            }

            return res.status(200).json({ user });
        } catch (error) {
            console.error('Error removing profile image:', error);
            return res.status(500).json({ message: 'Server error' });
        }
    }

    const match = typeof profileImage === 'string'
        ? /^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/]+={0,2})$/.exec(profileImage)
        : null;

    if (!match) {
        return res.status(400).json({ message: 'A PNG, JPEG, or WebP profile image is required' });
    }

    const image = Buffer.from(match[2], 'base64');
    if (
        image.length === 0 ||
        image.length > 1024 * 1024 ||
        image.toString('base64').replace(/=+$/, '') !== match[2].replace(/=+$/, '')
    ) {
        return res.status(400).json({ message: 'Profile image must be a valid image smaller than 1 MB' });
    }

    const format = match[1];
    const isPng = format === 'png' &&
        image.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const isJpeg = format === 'jpeg' &&
        image[0] === 0xff && image[1] === 0xd8 && image[2] === 0xff;
    const isWebp = format === 'webp' &&
        image.toString('ascii', 0, 4) === 'RIFF' &&
        image.toString('ascii', 8, 12) === 'WEBP';

    if (!isPng && !isJpeg && !isWebp) {
        return res.status(400).json({ message: 'The uploaded file does not match its image format' });
    }

    try {
        const user = await User.findByIdAndUpdate(
            req.user._id,
            { $set: { profileImage } },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({ message: 'Account no longer exists' });
        }

        res.status(200).json({ user });
    } catch (error) {
        console.error('Error updating profile image:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

export { registerUser };
