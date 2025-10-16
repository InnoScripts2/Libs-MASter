import mongoose from 'mongoose';

import { env } from './env';
import { logger } from './logger';

type ConnectionResult = {
    connection: typeof mongoose | null;
    uri: string;
};

export const connectMongo = async (): Promise<ConnectionResult> => {
    const uri = env.nodeEnv === 'test' && env.mongoUriTest ? env.mongoUriTest : env.mongoUri;

    try {
        const connection = await mongoose.connect(uri);
        logger.info(`MongoDB connected: ${uri}`);
        return { connection, uri };
    } catch (error) {
        logger.error('MongoDB connection error', { error });
        throw error;
    }
};

export const disconnectMongo = async (): Promise<void> => {
    await mongoose.disconnect();
};
