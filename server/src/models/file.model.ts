import type { Document, Model } from 'mongoose';
import { Schema, model } from 'mongoose';

export interface IFile {
    filename: string;
    originalName: string;
    mimeType: string;
    size: number;
    uploader: Schema.Types.ObjectId;
    path: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface IFileDocument extends IFile, Document { }
export interface IFileModel extends Model<IFileDocument> { }

const FileSchema = new Schema<IFileDocument, IFileModel>(
    {
        filename: { type: String, required: true },
        originalName: { type: String, required: true },
        mimeType: { type: String, required: true },
        size: { type: Number, required: true },
        uploader: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        path: { type: String, required: true }
    },
    { timestamps: true, versionKey: false }
);

export const FileModel = model<IFileDocument, IFileModel>('File', FileSchema);
