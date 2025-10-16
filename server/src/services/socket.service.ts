import type { Server as HTTPServer } from 'http';
import { Server as SocketIOServer, type Socket } from 'socket.io';

import { logger } from '../config/logger';

export interface NotificationPayload {
    event: string;
    data: Record<string, unknown>;
}

let io: SocketIOServer | null = null;

export const initSocketServer = (server: HTTPServer): SocketIOServer => {
    io = new SocketIOServer(server, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST']
        }
    });

    io.on('connection', (socket: Socket) => {
        logger.info('Socket connected', { socketId: socket.id });

        socket.on('disconnect', (reason: string) => {
            logger.info('Socket disconnected', { socketId: socket.id, reason });
        });

        socket.on('client:ping', () => {
            socket.emit('server:pong');
        });
    });

    return io;
};

export const getSocketServer = (): SocketIOServer => {
    if (!io) {
        throw new Error('Socket server not initialized');
    }
    return io;
};

export const broadcastNotification = async ({ event, data }: NotificationPayload): Promise<void> => {
    try {
        getSocketServer().emit(event, data);
    } catch (error) {
        logger.error('Failed to broadcast notification', { error, event });
    }
};
