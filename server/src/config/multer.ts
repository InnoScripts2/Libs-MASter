import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import type { Request } from 'express';
import multer from 'multer';
import { randomBytes } from 'crypto';

import { env } from './env';

const uploadsDir = join(process.cwd(), 'uploads');

if (!existsSync(uploadsDir)) {
    mkdirSync(uploadsDir, { recursive: true });
}

type DestinationCb = (error: Error | null, destination: string) => void;
type FileNameCb = (error: Error | null, filename: string) => void;

const storage = multer.diskStorage({
    destination: (_req: Request, _file: Express.Multer.File, cb: DestinationCb) => {
        cb(null, uploadsDir);
    },
    filename: (_req: Request, file: Express.Multer.File, cb: FileNameCb) => {
        const parts = file.originalname.split('.');
        const ext = parts.length > 1 ? parts.pop() : 'bin';
        const uniqueName = randomBytes(16).toString('hex');
        cb(null, `${uniqueName}.${ext}`);
    }
});

export const upload = multer({
    storage,
    limits: {
        fileSize: env.fileUploadMaxSizeMb * 1024 * 1024
    }
});
