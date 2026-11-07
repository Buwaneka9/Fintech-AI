import jwt from 'jsonwebtoken';
import User from '../Models/User.js';

// Requires a valid "Authorization: Bearer <token>" header.
// The user is loaded from the database on every request, so a blocked
// account or a changed role takes effect immediately (not after the token expires).
export const requireAuth = async (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if (!token) {
        return res.status(401).json({ message: 'Not logged in' });
    }

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
        return res.status(401).json({ message: 'Session expired or invalid. Please log in again.' });
    }

    try {
        const user = await User.findById(payload.userId).select('-password -profileImage');

        if (!user) {
            return res.status(401).json({ message: 'Account no longer exists' });
        }
        if (user.isActive === false) {
            return res.status(403).json({ message: 'This account has been blocked' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// Use after requireAuth: only allows users whose role is "admin".
export const requireAdmin = (req, res, next) => {
    if (req.user?.role !== 'admin') {
        return res.status(403).json({ message: 'Admins only' });
    }
    next();
};
