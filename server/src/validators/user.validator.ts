import Joi from 'joi';

export const updateProfileSchema = Joi.object({
    body: Joi.object({
        fullName: Joi.string().min(3).max(120).optional(),
        roles: Joi.array().items(Joi.string()).optional()
    })
});
