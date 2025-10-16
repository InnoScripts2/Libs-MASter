import 'express-async-errors';
import cookieParser from 'cookie-parser';
import express from 'express';

import { env } from './config/env';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middlewares/error.middleware';
import { requestContext } from './middlewares/request-context.middleware';
import { requestLogger } from './middlewares/request-logger.middleware';
import { applySecurityMiddleware } from './middlewares/security.middleware';

const app = express();

app.disable('x-powered-by');
app.use(requestContext);
app.use(requestLogger);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
applySecurityMiddleware(app);

app.use(env.apiPrefix, routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
