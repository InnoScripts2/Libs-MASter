import Joi from 'joi';

const passwordPattern = Joi.string().min(8).max(64).required();

export const registerSchema = Joi.object({
    body: Joi.object({
        email: Joi.string().email().required(),
        password: passwordPattern,
        fullName: Joi.string().min(3).max(120).required()
    })
});

export const loginSchema = Joi.object({
    body: Joi.object({
        email: Joi.string().email().required(),
        password: passwordPattern
    })
});

export const refreshSchema = Joi.object({
    body: Joi.object({
        refreshToken: Joi.string().min(20).required()
    })
});
