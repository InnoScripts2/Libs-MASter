import { join } from 'path';
import { promises as fs } from 'fs';

import { FileModel } from '../models/file.model';
import type { IUserDocument } from '../models/user.model';
import { ApiError } from '../utils/api-error';
import { HttpStatus } from '../utils/http-status';

interface UploadedFilePayload {
    filename: string;
    originalname: string;
    mimetype: string;
    size: number;
    path: string;
}

interface UploadPayload {
    file: UploadedFilePayload;
    user: IUserDocument;
}

export const saveFileMetadata = async ({ file, user }: UploadPayload) => {
    const record = await FileModel.create({
        filename: file.filename,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        uploader: user._id,
        path: file.path
    });
    return record;
};

export const deleteFile = async (fileId: string, user: IUserDocument) => {
    const file = await FileModel.findById(fileId);
    if (!file) {
        throw new ApiError(HttpStatus.NOT_FOUND, 'File not found');
    }

    if (file.uploader.toString() !== user._id.toString()) {
        throw new ApiError(HttpStatus.FORBIDDEN, 'You cannot delete this file');
    }

    await fs.unlink(file.path).catch(() => undefined);
    await file.deleteOne();
};

export const resolveFilePath = (filename: string): string => {
    return join(process.cwd(), 'uploads', filename);
};
