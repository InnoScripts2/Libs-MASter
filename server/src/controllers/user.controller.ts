import type { Request, Response } from 'express';

import { HttpStatus } from '../utils/http-status';
import * as userService from '../services/user.service';

export const getProfile = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
        res.status(HttpStatus.UNAUTHORIZED).json({ message: 'Unauthorized' });
        return;
    }

    const user = await userService.getUserById(req.user._id.toString());
    res.status(HttpStatus.OK).json({ user });
};

export const updateProfile = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
        res.status(HttpStatus.UNAUTHORIZED).json({ message: 'Unauthorized' });
        return;
    }

    const user = await userService.updateProfile(req.user._id.toString(), req.body);
    res.status(HttpStatus.OK).json({ user });
};

export const listUsers = async (_req: Request, res: Response): Promise<void> => {
    const users = await userService.listUsers();
    res.status(HttpStatus.OK).json({ users });
};
