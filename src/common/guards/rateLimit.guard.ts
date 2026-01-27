import { ExecutionContext, Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';
import { Request } from 'express';
import { appConfig } from '../config/app.config.js';
import { RoleType } from '../enums/role.enum.js';
import { AuthHelper } from '../instances/auth.helper.js';

@Injectable()
export class RateLimitGuard extends ThrottlerGuard {
    async canActivate(context: ExecutionContext): Promise<boolean> {
        if (appConfig.server !== 'prod') {
            return true;
        }

        const request = context.switchToHttp().getRequest<Request>();

        let tracker = 'unknown';
        const forwardedFor = request.headers['x-forwarded-for'];
        if (typeof forwardedFor === 'string' && forwardedFor.length > 0) {
            tracker = forwardedFor.split(',')[0].trim();
        } else if (request.socket?.remoteAddress) {
            tracker = request.socket.remoteAddress;
        } else if (request.ip) {
            tracker = request.ip;
        }

        // Try to extract and validate token for authenticated users
        // If no token or invalid token, treat as unauthenticated (public route)
        // Default limit for unauthenticated users
        let limit = 5;
        let ttl = 60000;

        try {
            const payload = AuthHelper.extractAndValidateToken(request);
            const role = payload?.role as RoleType;

            // Apply role-based limits for authenticated users
            if (role === RoleType.ADMIN) {
                limit = 100;
            } else if (role === RoleType.USER) {
                limit = 10;
            }
        } catch {}

        const originalGetTracker = (this as any).getTracker.bind(this);
        (this as any).getTracker = async () => tracker;

        const originalThrottlers = this.throttlers;
        (this as any).throttlers = [{ limit, ttl }];

        try {
            return await super.canActivate(context);
        } finally {
            (this as any).getTracker = originalGetTracker;
            (this as any).throttlers = originalThrottlers;
        }
    }
}
