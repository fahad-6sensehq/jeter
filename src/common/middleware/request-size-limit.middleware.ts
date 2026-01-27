import { Injectable, NestMiddleware, PayloadTooLargeException } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import { IpBlacklistService } from '../../modules/security/ip-blacklist.service.js';
import { ddosConfig } from '../config/ddos.config.js';

@Injectable()
export class RequestSizeLimitMiddleware implements NestMiddleware {
    constructor(private readonly ipBlacklistService: IpBlacklistService) {}

    async use(req: Request, res: Response, next: NextFunction) {
        if (!ddosConfig.enabled) {
            return next();
        }

        // Check Content-Length header
        const contentLength = req.headers['content-length'];
        if (contentLength && parseInt(contentLength, 10) > ddosConfig.maxRequestSize) {
            // Extract IP for violation tracking
            let ip = 'unknown';
            const forwardedFor = req.headers['x-forwarded-for'];
            if (typeof forwardedFor === 'string' && forwardedFor.length > 0) {
                ip = forwardedFor.split(',')[0].trim();
            } else if (req.socket?.remoteAddress) {
                ip = req.socket.remoteAddress;
            }

            await this.ipBlacklistService.recordViolation(ip);
            throw new PayloadTooLargeException(
                `Request body size exceeds maximum allowed size of ${ddosConfig.maxRequestSize} bytes`,
            );
        }

        // Set up body size limit on the request
        req.setTimeout(ddosConfig.connectionTimeout, () => {
            res.status(408).send('Request timeout');
        });

        next();
    }
}
