import jwt from 'jsonwebtoken';

import { env } from '../config/env';
import { getRedisClient } from '../config/redis';
import { logger } from '../config/logger';

export interface TokenPair {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}

type TokenPayload = jwt.JwtPayload & {
    sub: string;
    email: string;
    roles: string[];
};

const ACCESS_TOKEN_KEY_PREFIX = 'auth:access:';
const REFRESH_TOKEN_KEY_PREFIX = 'auth:refresh:';

export const parseDuration = (duration: string): number => {
    const match = duration.match(/^(\d+)([smhd])$/);
    if (!match) {
        throw new Error('Invalid duration format. Use format like 15m, 7d.');
    }

    const value = Number(match[1]);
    const unit = match[2];

    switch (unit) {
        case 's':
            return value;
        case 'm':
            return value * 60;
        case 'h':
            return value * 3600;
        case 'd':
            return value * 86400;
        default:
            return value;
    }
};

export const createTokenPair = async (payload: TokenPayload): Promise<TokenPair> => {
    const accessExpiresInSeconds = parseDuration(env.jwtAccessExpiresIn);
    const refreshExpiresInSeconds = parseDuration(env.jwtRefreshExpiresIn);

    const accessOptions: jwt.SignOptions = {
        expiresIn: accessExpiresInSeconds,
        subject: payload.sub
    };
    const refreshOptions: jwt.SignOptions = {
        expiresIn: refreshExpiresInSeconds,
        subject: payload.sub
    };

    const accessToken = jwt.sign(payload as jwt.JwtPayload, env.jwtSecret as jwt.Secret, accessOptions);

    const refreshToken = jwt.sign(payload as jwt.JwtPayload, env.jwtRefreshSecret as jwt.Secret, refreshOptions);

    const redis = getRedisClient();
    await redis.set(
        `${ACCESS_TOKEN_KEY_PREFIX}${payload.sub}`,
        accessToken,
        {
            EX: accessExpiresInSeconds
        }
    );
    await redis.set(
        `${REFRESH_TOKEN_KEY_PREFIX}${payload.sub}`,
        refreshToken,
        {
            EX: refreshExpiresInSeconds
        }
    );

    return { accessToken, refreshToken, expiresIn: accessExpiresInSeconds };
};

export const rotateRefreshToken = async (userId: string, refreshToken: string): Promise<TokenPair> => {
    const redis = getRedisClient();
    const storedToken = await redis.get(`${REFRESH_TOKEN_KEY_PREFIX}${userId}`);

    if (storedToken !== refreshToken) {
        throw new Error('Refresh token mismatch');
    }

    const payload = jwt.verify(refreshToken, env.jwtRefreshSecret as jwt.Secret) as TokenPayload;
    return createTokenPair(payload);
};

export const revokeTokens = async (userId: string): Promise<void> => {
    const redis = getRedisClient();
    await redis.del(`${ACCESS_TOKEN_KEY_PREFIX}${userId}`);
    await redis.del(`${REFRESH_TOKEN_KEY_PREFIX}${userId}`);
};

export const isTokenActive = async (userId: string, token: string): Promise<boolean> => {
    const redis = getRedisClient();
    const cachedToken = await redis.get(`${ACCESS_TOKEN_KEY_PREFIX}${userId}`);
    if (!cachedToken) {
        return false;
    }
    return cachedToken === token;
};

export const decodeToken = (token: string, secret: string): TokenPayload => {
    return jwt.verify(token, secret as jwt.Secret) as TokenPayload;
};

export const getTokenExpiry = (token: string, secret: string): Date => {
    const decoded = jwt.verify(token, secret as jwt.Secret) as jwt.JwtPayload;
    if (!decoded.exp) {
        throw new Error('Token has no exp claim');
    }
    return new Date(decoded.exp * 1000);
};

export const isTokenExpired = (token: string, secret: string): boolean => {
    try {
        const expiry = getTokenExpiry(token, secret);
        return Date.now() > expiry.getTime();
    } catch (error) {
        logger.warn('Failed to parse token expiration', { error });
        return true;
    }
};

export const getRefreshTokenTTL = (): number => parseDuration(env.jwtRefreshExpiresIn);
