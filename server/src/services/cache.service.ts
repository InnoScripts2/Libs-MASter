import type { RedisClientType } from 'redis';

import { getRedisClient } from '../config/redis';

class CacheService {
    private readonly client: RedisClientType;

    constructor() {
        this.client = getRedisClient();
    }

    async set<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
        const payload = JSON.stringify(value);
        if (ttlSeconds) {
            await this.client.set(key, payload, { EX: ttlSeconds });
        } else {
            await this.client.set(key, payload);
        }
    }

    async get<T>(key: string): Promise<T | null> {
        const value = await this.client.get(key);
        if (!value) {
            return null;
        }
        return JSON.parse(value) as T;
    }

    async del(key: string): Promise<void> {
        await this.client.del(key);
    }

    async exists(key: string): Promise<boolean> {
        const result = await this.client.exists(key);
        return result === 1;
    }
}

export const cacheService = new CacheService();
