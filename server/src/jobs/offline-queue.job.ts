import cron from 'node-cron';

import { flushOfflineQueue } from '../services/offline-queue.service';
import { logger } from '../config/logger';

export const registerOfflineQueueJob = (): void => {
    cron.schedule('*/5 * * * *', async () => {
        try {
            await flushOfflineQueue();
        } catch (error) {
            logger.error('Offline queue job failed', { error });
        }
    });
};
