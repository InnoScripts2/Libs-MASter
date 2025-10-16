import compression from 'compression';
import cors from 'cors';
import type { Application, NextFunction, Request, Response } from 'express';
import helmet from 'helmet';
import hpp from 'hpp';
import mongoSanitize from 'express-mongo-sanitize';
import xssClean from 'xss-clean';

import { env } from '../config/env';
import { apiRateLimiter } from './rate-limiter.middleware';

export const applySecurityMiddleware = (app: Application): void => {
    app.set('trust proxy', 1);

    app.use(helmet());
    app.use(cors({ origin: '*', credentials: true }));
    app.use(apiRateLimiter);
    app.use(mongoSanitize());
    app.use(xssClean());
    app.use(hpp());
    app.use(compression());

    app.use((req: Request, _res: Response, next: NextFunction) => {
        req.setTimeout(env.rateLimitWindowMs);
        next();
    });
};
