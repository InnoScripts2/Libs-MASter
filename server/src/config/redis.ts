import { createClient, type RedisClientType } from 'redis';

import { env } from './env';
import { logger } from './logger';

let client: RedisClientType | null = null;

export const getRedisClient = (): RedisClientType => {
    if (!client) {
        client = createClient({ url: env.redisUrl });

        client.on('error', (error: unknown) => {
            logger.error('Redis connection error', { error });
        });

        client.on('connect', () => {
            logger.info('Redis connected');
        });

        client.on('reconnecting', () => {
            logger.warn('Redis reconnecting');
        });
    }

    return client;
};

export const connectRedis = async (): Promise<RedisClientType> => {
    const redisClient = getRedisClient();
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
    return redisClient;
};

export const disconnectRedis = async (): Promise<void> => {
    if (client && client.isOpen) {
        await client.quit();
    }
};
