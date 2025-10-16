import type { Server as HTTPServer } from 'http';

import { initSocketServer } from '../services/socket.service';

export const bootstrapSockets = (server: HTTPServer): void => {
    initSocketServer(server);
};
