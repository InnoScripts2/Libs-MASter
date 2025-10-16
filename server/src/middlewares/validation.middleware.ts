import type { NextFunction, Request, Response } from 'express';
import type Joi from 'joi';

import { ApiError } from '../utils/api-error';
import { HttpStatus } from '../utils/http-status';

export const validate = (schema: Joi.ObjectSchema | Joi.ArraySchema) =>
    async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
        try {
            const data = {
                body: req.body,
                params: req.params,
                query: req.query,
                files: req.files
            };

            await schema.validateAsync(data, { abortEarly: false, allowUnknown: true });
            next();
        } catch (error) {
            if (error instanceof Error) {
                throw new ApiError(HttpStatus.BAD_REQUEST, error.message);
            }
            throw new ApiError(HttpStatus.BAD_REQUEST, 'Validation error');
        }
    };
