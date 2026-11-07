const buckets = new Map();
let nextLimiterId = 0;

export const createRateLimiter = ({ limit, windowMs, message }) => {
    const limiterId = nextLimiterId++;

    return (req, res, next) => {
        const now = Date.now();
        const address = req.ip || req.socket.remoteAddress || 'unknown';
        const key = `${limiterId}:${address}`;
        let bucket = buckets.get(key);

        if (!bucket || bucket.resetAt <= now) {
            if (buckets.size >= 10000) {
                for (const [bucketKey, entry] of buckets) {
                    if (entry.resetAt <= now) buckets.delete(bucketKey);
                }
            }
            if (!bucket && buckets.size >= 10000) {
                return res.status(429).json({ message: 'Request capacity reached. Please try again later.' });
            }
            bucket = { count: 0, resetAt: now + windowMs };
            buckets.set(key, bucket);
        }

        res.set('RateLimit-Limit', String(limit));
        res.set('RateLimit-Remaining', String(Math.max(limit - bucket.count - 1, 0)));
        res.set('RateLimit-Reset', String(Math.ceil(bucket.resetAt / 1000)));

        if (bucket.count >= limit) {
            res.set('Retry-After', String(Math.ceil((bucket.resetAt - now) / 1000)));
            return res.status(429).json({ message });
        }

        bucket.count += 1;
        next();
    };
};

export const loginRateLimit = createRateLimiter({
    limit: 10,
    windowMs: 15 * 60 * 1000,
    message: 'Too many login attempts. Please try again later.',
});

export const registrationRateLimit = createRateLimiter({
    limit: 10,
    windowMs: 60 * 60 * 1000,
    message: 'Too many registration attempts. Please try again later.',
});

export const invitationRateLimit = createRateLimiter({
    limit: 5,
    windowMs: 60 * 60 * 1000,
    message: 'Too many invitation redemption attempts. Please try again later.',
});

export const adminInvitationRateLimit = createRateLimiter({
    limit: 20,
    windowMs: 60 * 60 * 1000,
    message: 'Too many invitation requests. Please try again later.',
});
