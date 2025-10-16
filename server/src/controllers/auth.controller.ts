import type { Request, Response } from 'express';

import { HttpStatus } from '../utils/http-status';
import * as authService from '../services/auth.service';

export const register = async (req: Request, res: Response): Promise<void> => {
    const { user, tokens } = await authService.register(req.body);
    res.status(HttpStatus.CREATED).json({ user, tokens });
};

export const login = async (req: Request, res: Response): Promise<void> => {
    const { user, tokens } = await authService.login(req.body);
    res.status(HttpStatus.OK).json({ user, tokens });
};

export const refresh = async (req: Request, res: Response): Promise<void> => {
    const { refreshToken } = req.body;
    const tokens = await authService.refreshTokens(refreshToken);
    res.status(HttpStatus.OK).json({ tokens });
};

export const logout = async (req: Request, res: Response): Promise<void> => {
    if (!req.user) {
        res.status(HttpStatus.UNAUTHORIZED).json({ message: 'Unauthorized' });
        return;
    }

    await authService.logout(req.user._id.toString());
    res.status(HttpStatus.NO_CONTENT).send();
};
