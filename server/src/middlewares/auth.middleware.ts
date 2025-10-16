import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '../config/env';
import { logger } from '../config/logger';
import { UserModel } from '../models/user.model';
import { ApiError } from '../utils/api-error';
import { HttpStatus } from '../utils/http-status';

type JwtPayload = {
    sub: string;
    email: string;
};

export const authenticate = async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, 'Authorization header missing');
    }

    const token = authHeader.substring(7);

    try {
        const payload = jwt.verify(token, env.jwtSecret) as JwtPayload;
        const user = await UserModel.findById(payload.sub).select('-password');

        if (!user) {
            throw new ApiError(HttpStatus.UNAUTHORIZED, 'User not found');
        }

        req.user = user;
        next();
    } catch (error) {
        logger.warn('Failed to authenticate request', { error });
        throw new ApiError(HttpStatus.UNAUTHORIZED, 'Invalid or expired token');
    }
};
