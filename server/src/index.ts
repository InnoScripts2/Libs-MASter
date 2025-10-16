import http from 'http';

import app from './app';
import { connectMongo } from './config/database';
import { connectRedis } from './config/redis';
import { env } from './config/env';
import { logger } from './config/logger';
import { bootstrapSockets } from './sockets';
import { registerOfflineQueueJob } from './jobs/offline-queue.job';

const server = http.createServer(app);

const start = async () => {
    try {
        await connectMongo();
        await connectRedis();

        bootstrapSockets(server);
        registerOfflineQueueJob();

        server.listen(env.port, () => {
            logger.info(`Server listening on port ${env.port}`);
        });
    } catch (error) {
        logger.error('Failed to start server', { error });
        process.exit(1);
    }
};

void start();

process.on('SIGINT', () => {
    logger.info('Received SIGINT, shutting down');
    server.close(() => process.exit(0));
});

process.on('unhandledRejection', (reason: unknown) => {
    logger.error('Unhandled rejection', { reason });
});
