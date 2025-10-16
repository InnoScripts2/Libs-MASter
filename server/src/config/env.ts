import { config as loadEnv } from 'dotenv';
import Joi from 'joi';

loadEnv();

const envSchema = Joi.object({
    NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),
    PORT: Joi.number().default(3000),
    API_PREFIX: Joi.string().default('/api'),
    MONGODB_URI: Joi.string().uri().required(),
    MONGODB_URI_TEST: Joi.string().uri().default(''),
    REDIS_URL: Joi.string().uri().required(),
    JWT_SECRET: Joi.string().min(16).required(),
    JWT_REFRESH_SECRET: Joi.string().min(24).required(),
    JWT_ACCESS_EXPIRES_IN: Joi.string().default('15m'),
    JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),
    RATE_LIMIT_WINDOW_MS: Joi.number().default(60_000),
    RATE_LIMIT_MAX: Joi.number().default(100),
    EMAIL_HOST: Joi.string().required(),
    EMAIL_PORT: Joi.number().default(587),
    EMAIL_SECURE: Joi.boolean().default(false),
    EMAIL_USER: Joi.string().email().required(),
    EMAIL_PASSWORD: Joi.string().required(),
    EMAIL_FROM: Joi.string().required(),
    SMTP_TLS_REJECT_UNAUTHORIZED: Joi.boolean().default(false),
    FILE_UPLOAD_MAX_SIZE_MB: Joi.number().default(10),
    OFFLINE_QUEUE_KEY: Joi.string().default('offline:queue')
}).unknown();

const { value: envConfig, error } = envSchema.validate(process.env, { abortEarly: false });

if (error) {
    throw new Error(`Environment validation error: ${error.message}`);
}

export const env = {
    nodeEnv: envConfig.NODE_ENV as string,
    port: envConfig.PORT as number,
    apiPrefix: envConfig.API_PREFIX as string,
    mongoUri: envConfig.MONGODB_URI as string,
    mongoUriTest: envConfig.MONGODB_URI_TEST as string,
    redisUrl: envConfig.REDIS_URL as string,
    jwtSecret: envConfig.JWT_SECRET as string,
    jwtRefreshSecret: envConfig.JWT_REFRESH_SECRET as string,
    jwtAccessExpiresIn: envConfig.JWT_ACCESS_EXPIRES_IN as string,
    jwtRefreshExpiresIn: envConfig.JWT_REFRESH_EXPIRES_IN as string,
    rateLimitWindowMs: envConfig.RATE_LIMIT_WINDOW_MS as number,
    rateLimitMax: envConfig.RATE_LIMIT_MAX as number,
    email: {
        host: envConfig.EMAIL_HOST as string,
        port: envConfig.EMAIL_PORT as number,
        secure: envConfig.EMAIL_SECURE as boolean,
        user: envConfig.EMAIL_USER as string,
        password: envConfig.EMAIL_PASSWORD as string,
        from: envConfig.EMAIL_FROM as string,
        tlsRejectUnauthorized: envConfig.SMTP_TLS_REJECT_UNAUTHORIZED as boolean
    },
    fileUploadMaxSizeMb: envConfig.FILE_UPLOAD_MAX_SIZE_MB as number,
    offlineQueueKey: envConfig.OFFLINE_QUEUE_KEY as string
};
