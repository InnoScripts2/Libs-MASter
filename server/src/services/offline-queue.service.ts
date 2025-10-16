import { cacheService } from './cache.service';
import { env } from '../config/env';
import { logger } from '../config/logger';
import { OfflineTaskModel, type IOfflineTaskDocument } from '../models/offline-task.model';

interface OfflineTaskPayload {
    type: IOfflineTaskDocument['type'];
    payload: Record<string, unknown>;
}

const QUEUE_KEY = env.offlineQueueKey;

export const enqueueOfflineTask = async (task: OfflineTaskPayload): Promise<void> => {
    await OfflineTaskModel.create({
        ...task,
        attempts: 0,
        maxAttempts: 5,
        status: 'pending'
    });

    const tasks = (await cacheService.get<OfflineTaskPayload[]>(QUEUE_KEY)) ?? [];
    tasks.push(task);
    await cacheService.set(QUEUE_KEY, tasks);

    logger.warn('Task queued for offline processing', { type: task.type });
};

export const flushOfflineQueue = async (): Promise<void> => {
    const tasks = (await cacheService.get<OfflineTaskPayload[]>(QUEUE_KEY)) ?? [];
    if (!tasks.length) {
        return;
    }

    logger.info('Flushing offline queue', { count: tasks.length });

    for (const task of tasks) {
        try {
            switch (task.type) {
                case 'email':
                    {
                        const { sendEmail } = await import('./email.service');
                        await sendEmail({
                            to: String(task.payload.to),
                            subject: String(task.payload.subject ?? 'Background email'),
                            html: typeof task.payload.html === 'string' ? task.payload.html : undefined,
                            text: typeof task.payload.text === 'string' ? task.payload.text : undefined
                        });
                    }
                    break;
                case 'notification':
                    {
                        const { broadcastNotification } = await import('./socket.service');
                        const { event, data } = task.payload as {
                            event?: unknown;
                            data?: unknown;
                        };

                        if (typeof event === 'string' && typeof data === 'object' && data !== null) {
                            await broadcastNotification({ event, data: data as Record<string, unknown> });
                        } else {
                            logger.warn('Skipping notification due to invalid payload', { payload: task.payload });
                        }
                    }
                    break;
                case 'webhook':
                    // Placeholder for webhook replay logic
                    break;
                default:
                    logger.warn('Unknown offline task type', { type: task.type });
            }
        } catch (error) {
            logger.error('Failed to process offline task', { error, task });
        }
    }

    await cacheService.del(QUEUE_KEY);
    await OfflineTaskModel.updateMany({ status: 'pending' }, { status: 'completed' });
};
