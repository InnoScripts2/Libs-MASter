import type { NextFunction, Request, Response } from 'express';

import { createRequestId } from '../utils/request-id';

export const requestContext = (req: Request, _res: Response, next: NextFunction): void => {
    req.requestId = createRequestId();
    next();
};
