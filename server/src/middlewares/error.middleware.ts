import type { NextFunction, Request, Response } from 'express';

import { logger } from '../config/logger';
import { ApiError } from '../utils/api-error';
import { HttpStatus } from '../utils/http-status';

type ErrorResponse = {
    statusCode: number;
    message: string;
    path: string;
    requestId?: string;
};

export const notFoundHandler = (req: Request, res: Response): void => {
    res.status(HttpStatus.NOT_FOUND).json({
        statusCode: HttpStatus.NOT_FOUND,
        message: `Route ${req.originalUrl} not found`,
        path: req.originalUrl,
        requestId: req.requestId
    });
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorHandler = (error: unknown, req: Request, res: Response, _next: NextFunction): void => {
    if (error instanceof ApiError) {
        res.status(error.statusCode).json({
            statusCode: error.statusCode,
            message: error.message,
            path: req.originalUrl,
            requestId: req.requestId
        });
        return;
    }

    logger.error('Unhandled error', { error, path: req.originalUrl, requestId: req.requestId });

    const payload: ErrorResponse = {
        statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
        message: 'Internal server error',
        path: req.originalUrl,
        requestId: req.requestId
    };

    res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(payload);
};
