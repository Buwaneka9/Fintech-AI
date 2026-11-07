// Creates the first administrator exactly once.
//
// Set ADMIN_EMAIL, ADMIN_PASSWORD and optionally ADMIN_NAME in backend/.env or
// the process environment, then run `npm run create-admin` from backend.
//
// The bootstrapAdmin unique index prevents a second bootstrap, even if two
// bootstrap processes are started at the same time.

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../api/Models/User.js';

dotenv.config();

const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || '';
const name = (process.env.ADMIN_NAME || 'Admin').trim();

try {
    if (!process.env.MONGO) throw new Error('MONGO is not set in backend/.env');
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error('Set a valid ADMIN_EMAIL in the backend environment.');
    }
    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) {
        throw new Error('ADMIN_PASSWORD must be between 8 and 72 bytes.');
    }
    if (name.length === 0 || name.length > 100) {
        throw new Error('ADMIN_NAME must be between 1 and 100 characters.');
    }

    await mongoose.connect(process.env.MONGO);
    await User.init();

    if (await User.exists({ role: 'admin' })) {
        throw new Error('An administrator already exists; bootstrap is disabled.');
    }
    if (await User.exists({ email })) {
        throw new Error('That email already belongs to an account. Bootstrap will not modify existing users.');
    }

    await User.create({
        name,
        email,
        password: await bcrypt.hash(password, 10),
        role: 'admin',
        bootstrapAdmin: true,
    });
    console.log('Initial administrator created. Bootstrap cannot be run again.');
} catch (error) {
    console.error('Could not create admin:', error.message);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}
