import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import winston from 'winston';

const logDir = join(process.cwd(), 'logs');

if (!existsSync(logDir)) {
    mkdirSync(logDir, { recursive: true });
}

const logFormat = winston.format.printf(({ level, message, timestamp, ...metadata }: winston.Logform.TransformableInfo) => {
    const context = Object.keys(metadata).length ? ` ${JSON.stringify(metadata)}` : '';
    return `${timestamp} [${level.toUpperCase()}] ${message}${context}`;
});

export const logger = winston.createLogger({
    level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    format: winston.format.combine(winston.format.timestamp(), logFormat),
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
                logFormat
            )
        }),
        new winston.transports.File({ filename: join(logDir, 'error.log'), level: 'error' }),
        new winston.transports.File({ filename: join(logDir, 'combined.log') })
    ],
    exceptionHandlers: [new winston.transports.File({ filename: join(logDir, 'exceptions.log') })]
});
