import { UserModel, type IUserDocument } from '../models/user.model';
import { ApiError } from '../utils/api-error';
import { HttpStatus } from '../utils/http-status';

export const getUserById = async (userId: string): Promise<IUserDocument> => {
    const user = await UserModel.findById(userId).select('-password');
    if (!user) {
        throw new ApiError(HttpStatus.NOT_FOUND, 'User not found');
    }
    return user;
};

export const updateProfile = async (
    userId: string,
    update: Partial<Pick<IUserDocument, 'fullName' | 'roles'>>
): Promise<IUserDocument> => {
    const user = await UserModel.findByIdAndUpdate(userId, update, { new: true }).select('-password');
    if (!user) {
        throw new ApiError(HttpStatus.NOT_FOUND, 'User not found');
    }
    return user;
};

export const listUsers = async (): Promise<IUserDocument[]> => {
    return UserModel.find().select('-password');
};
