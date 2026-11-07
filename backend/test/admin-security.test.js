import assert from 'node:assert/strict';
import { test } from 'node:test';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import AdminInvitation from '../api/Models/AdminInvitation.js';
import User from '../api/Models/User.js';
import { loginUser, registerUser } from '../api/Controllers/UserController.js';
import { requireAdmin } from '../api/middleware/auth.js';
import { createRateLimiter } from '../api/middleware/rateLimit.js';
import { hashInvitationCode, redeemInvitation } from '../api/services/adminInvitationService.js';

const createResponse = () => ({
    statusCode: 200,
    body: undefined,
    status(statusCode) {
        this.statusCode = statusCode;
        return this;
    },
    json(body) {
        this.body = body;
        return this;
    },
    set() {
        return this;
    },
});

test('public registration assigns user role and ignores a supplied user role', async (context) => {
    let savedUser;
    context.mock.method(User, 'findOne', async () => null);
    context.mock.method(User.prototype, 'save', async function () {
        savedUser = this;
    });

    const response = createResponse();
    await registerUser({
        body: {
            name: 'Test User',
            email: 'TEST@example.com',
            password: 'valid-password',
            role: 'user',
        },
    }, response);

    assert.equal(response.statusCode, 201);
    assert.equal(savedUser.role, 'user');
    assert.equal(savedUser.email, 'test@example.com');
});

test('public registration rejects an attempted admin role', async (context) => {
    context.mock.method(User.prototype, 'save', async () => {
        assert.fail('User must not be saved');
    });

    const response = createResponse();
    await registerUser({
        body: {
            name: 'Test Admin',
            email: 'admin@example.com',
            password: 'valid-password',
            role: 'admin',
        },
    }, response);

    assert.equal(response.statusCode, 403);
});

test('login includes the current user id and a safe default role in JWT claims', async (context) => {
    const secret = 'test-jwt-secret-for-auth-claims';
    const previousSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = secret;
    context.after(() => {
        if (previousSecret === undefined) delete process.env.JWT_SECRET;
        else process.env.JWT_SECRET = previousSecret;
    });

    const password = 'valid-password';
    context.mock.method(User, 'findOne', async () => ({
        _id: 'legacy-user-id',
        name: 'Legacy User',
        password: await bcrypt.hash(password, 4),
    }));

    const response = createResponse();
    await loginUser({ body: { email: 'legacy@example.com', password } }, response);
    const claims = jwt.verify(response.body.token, secret);

    assert.equal(response.statusCode, 200);
    assert.equal(claims.userId, 'legacy-user-id');
    assert.equal(claims.role, 'user');
});

test('invitation redemption uses an atomic single-use claim', async (context) => {
    const code = 'A'.repeat(43);
    let used = false;
    context.mock.method(AdminInvitation, 'findOneAndUpdate', (filter, update, options) => {
        assert.equal(filter.codeHash, hashInvitationCode(code));
        assert.equal(filter.usedAt, null);
        assert.equal(filter.revokedAt, null);
        assert.ok(filter.expiresAt.$gt instanceof Date);
        assert.equal(options.new, true);
        assert.ok(update.$set.usedAt instanceof Date);
        return {
            select: async () => {
                if (used) return null;
                used = true;
                return { _id: 'invitation-id', generatedBy: 'admin-id' };
            },
        };
    });

    const claims = await Promise.all([
        redeemInvitation(code, 'first-admin'),
        redeemInvitation(code, 'second-admin'),
    ]);

    assert.equal(claims.filter(Boolean).length, 1);
    assert.equal(claims.filter((claim) => claim === null).length, 1);
});

test('administrator authorization denies normal users', () => {
    const response = createResponse();
    let continued = false;

    requireAdmin({ user: { role: 'user' } }, response, () => {
        continued = true;
    });

    assert.equal(response.statusCode, 403);
    assert.equal(continued, false);
});

test('rate limiter rejects requests after the configured limit', () => {
    const limiter = createRateLimiter({
        limit: 1,
        windowMs: 60_000,
        message: 'Too many requests',
    });
    const request = { ip: `test-${Date.now()}`, socket: { remoteAddress: '127.0.0.1' } };
    let continued = 0;
    const next = () => { continued += 1; };
    const firstResponse = createResponse();
    const secondResponse = createResponse();

    limiter(request, firstResponse, next);
    limiter(request, secondResponse, next);

    assert.equal(continued, 1);
    assert.equal(secondResponse.statusCode, 429);
});
