import type { Document, Model } from 'mongoose';
import { Schema, model } from 'mongoose';

export interface IOfflineTask {
    type: 'email' | 'notification' | 'webhook';
    payload: Record<string, unknown>;
    attempts: number;
    maxAttempts: number;
    status: 'pending' | 'processing' | 'failed' | 'completed';
    lastError?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IOfflineTaskDocument extends IOfflineTask, Document { }

export interface IOfflineTaskModel extends Model<IOfflineTaskDocument> { }

const OfflineTaskSchema = new Schema<IOfflineTaskDocument, IOfflineTaskModel>(
    {
        type: {
            type: String,
            enum: ['email', 'notification', 'webhook'],
            required: true
        },
        payload: {
            type: Schema.Types.Mixed,
            required: true
        },
        attempts: {
            type: Number,
            default: 0
        },
        maxAttempts: {
            type: Number,
            default: 5
        },
        status: {
            type: String,
            enum: ['pending', 'processing', 'failed', 'completed'],
            default: 'pending'
        },
        lastError: {
            type: String,
            default: null
        }
    },
    { timestamps: true, versionKey: false }
);

export const OfflineTaskModel = model<IOfflineTaskDocument, IOfflineTaskModel>(
    'OfflineTask',
    OfflineTaskSchema
);
