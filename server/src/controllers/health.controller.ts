import type { Request, Response } from 'express';
import mongoose from 'mongoose';

import { HttpStatus } from '../utils/http-status';
import { getRedisClient } from '../config/redis';

export const healthcheck = async (_req: Request, res: Response): Promise<void> => {
    const redis = getRedisClient();
    const redisStatus = redis.isOpen ? 'up' : 'down';
    const mongoStatus = mongoose.connection.readyState === 1 ? 'up' : 'down';

    res.status(HttpStatus.OK).json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        services: {
            mongo: mongoStatus,
            redis: redisStatus
        }
    });
};
