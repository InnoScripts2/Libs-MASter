import type { Request, Response } from 'express';

import { saveFileMetadata, deleteFile } from '../services/file.service';
import { HttpStatus } from '../utils/http-status';
import { ApiError } from '../utils/api-error';

export const uploadFile = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, 'Unauthorized');
    }

    const file = req.file as unknown as {
        filename: string;
        originalname: string;
        mimetype: string;
        size: number;
        path: string;
    };

    if (!file) {
        throw new ApiError(HttpStatus.BAD_REQUEST, 'No file provided');
    }

    const record = await saveFileMetadata({ file, user: req.user });
    res.status(HttpStatus.CREATED).json({ file: record });
};

export const removeFile = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
        throw new ApiError(HttpStatus.UNAUTHORIZED, 'Unauthorized');
    }

    await deleteFile(req.params.id, req.user);
    res.status(HttpStatus.NO_CONTENT).send();
};
