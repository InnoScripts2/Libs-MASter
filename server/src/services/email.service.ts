import nodemailer from 'nodemailer';

import { env } from '../config/env';
import { logger } from '../config/logger';

interface EmailPayload {
    to: string;
    subject: string;
    html?: string;
    text?: string;
}

const transporter = nodemailer.createTransport({
    host: env.email.host,
    port: env.email.port,
    secure: env.email.secure,
    auth: {
        user: env.email.user,
        pass: env.email.password
    },
    tls: {
        rejectUnauthorized: env.email.tlsRejectUnauthorized
    }
});

export const sendEmail = async ({ to, subject, html, text }: EmailPayload): Promise<void> => {
    await transporter.sendMail({
        from: env.email.from,
        to,
        subject,
        html,
        text
    });
    logger.info('Email queued', { to, subject });
};
