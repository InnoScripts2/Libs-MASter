import type { Document, Model, Types } from 'mongoose';
import { Schema, model } from 'mongoose';

import { hashPassword } from '../utils/password';

export interface IUser {
    email: string;
    password: string;
    fullName: string;
    roles: string[];
    isEmailVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface IUserDocument extends IUser, Document {
    comparePassword(candidate: string): Promise<boolean>;
    isModified(path?: keyof IUser | string): boolean;
    _id: Types.ObjectId;
    id: string;
}

export interface IUserModel extends Model<IUserDocument> { }

const UserSchema = new Schema<IUserDocument, IUserModel>(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        password: {
            type: String,
            required: true,
            minlength: 8
        },
        fullName: {
            type: String,
            required: true,
            trim: true
        },
        roles: {
            type: [String],
            default: ['user']
        },
        isEmailVerified: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true, versionKey: false }
);

UserSchema.pre('save', async function hashUserPassword(this: IUserDocument) {
    if (typeof this.isModified === 'function' && !this.isModified('password')) {
        return;
    }

    this.password = await hashPassword(this.password);
});

UserSchema.methods.comparePassword = async function comparePassword(
    this: IUserDocument,
    candidate: string
): Promise<boolean> {
    const { comparePassword: compare } = await import('../utils/password');
    return compare(candidate, this.password);
};

export const UserModel = model<IUserDocument, IUserModel>('User', UserSchema);
