export class ApiError extends Error {
    public readonly statusCode: number;
    public readonly isOperational: boolean;

    constructor(statusCode: number, message: string, isOperational = true) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = isOperational;
        const capture = (Error as ErrorConstructor & {
            captureStackTrace?: (target: object, ctor: new (...args: unknown[]) => unknown) => void;
        }).captureStackTrace;

        if (capture) {
            capture(this, this.constructor as new (...args: unknown[]) => unknown);
        }
    }
}
