import jwt from 'jsonwebtoken';

import { UserModel } from '../models/user.model';
import { ApiError } from '../utils/api-error';
import { HttpStatus } from '../utils/http-status';
import { comparePassword } from '../utils/password';
import type { IUserDocument } from '../models/user.model';
import { createTokenPair, rotateRefreshToken, revokeTokens } from './token.service';
import { logger } from '../config/logger';
import { env } from '../config/env';

interface RegisterPayload {
    email: string;
    password: string;
    fullName: string;
}

interface LoginPayload {
    email: string;
    password: string;
}

export const register = async ({ email, password, fullName }: RegisterPayload): Promise<{
    user: IUserDocument;
    tokens: Awaited<ReturnType<typeof createTokenPair>>;
}> => {
    const exists = await UserModel.findOne({ email });
    if (exists) {
        throw new ApiError(HttpStatus.CONFLICT, 'User already exists');
    }

    const user = await UserModel.create({ email, password, fullName });
    const tokens = await createTokenPair({ sub: user.id, email: user.email, roles: user.roles });

    logger.info('User registered', { userId: user.id });

    return { user, tokens };
};

export const login = async ({ email, password }: LoginPayload): Promise<{
    user: IUserDocument;
    tokens: Awaited<ReturnType<typeof createTokenPair>>;
}> => {
    const user = await UserModel.findOne({ email });
    if (!user) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, 'Invalid credentials');
    }

    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, 'Invalid credentials');
    }

    const tokens = await createTokenPair({ sub: user.id, email: user.email, roles: user.roles });
    logger.info('User authenticated', { userId: user.id });

    return { user, tokens };
};

export const refreshTokens = async (refreshToken: string) => {
    try {
        const decoded = jwt.verify(refreshToken, env.jwtRefreshSecret) as jwt.JwtPayload;
        const userId = decoded.sub as string;
        const tokens = await rotateRefreshToken(userId, refreshToken);
        logger.info('Refresh token rotated', { userId });
        return tokens;
    } catch (error) {
        logger.warn('Failed to refresh token', { error });
        throw new ApiError(HttpStatus.UNAUTHORIZED, 'Unable to refresh token');
    }
};

export const logout = async (userId: string): Promise<void> => {
    await revokeTokens(userId);
    logger.info('User logged out', { userId });
};
