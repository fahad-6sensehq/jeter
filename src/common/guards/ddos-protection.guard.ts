import { ExecutionContext, ForbiddenException, Inject, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ThrottlerGuard, getOptionsToken, getStorageToken, type ThrottlerModuleOptions } from '@nestjs/throttler';
import { Request } from 'express';
import { IpBlacklistService } from '../../modules/security/ip-blacklist.service.js';
import { appConfig } from '../config/app.config.js';
import { ddosConfig } from '../config/ddos.config.js';
import { RoleType } from '../enums/role.enum.js';
import { AuthHelper } from '../instances/auth.helper.js';

@Injectable()
export class DdosProtectionGuard extends ThrottlerGuard {
    constructor(
        @Inject(getOptionsToken()) options: ThrottlerModuleOptions,
        @Inject(getStorageToken()) storageService: any,
        reflector: Reflector,
        private readonly ipBlacklistService: IpBlacklistService,
    ) {
        super(options, storageService, reflector);
    }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        if (!ddosConfig.enabled || appConfig.server !== 'prod') {
            return true;
        }

        const request = context.switchToHttp().getRequest<Request>();

        // Extract IP address
        let ip = 'unknown';
        const forwardedFor = request.headers['x-forwarded-for'];
        if (typeof forwardedFor === 'string' && forwardedFor.length > 0) {
            ip = forwardedFor.split(',')[0].trim();
        } else if (request.socket?.remoteAddress) {
            ip = request.socket.remoteAddress;
        } else if (request.ip) {
            ip = request.ip;
        }

        // Check if IP is blacklisted
        const isBlacklisted = await this.ipBlacklistService.isBlacklisted(ip);
        if (isBlacklisted) {
            throw new ForbiddenException('Your IP address has been temporarily blocked due to suspicious activity');
        }

        // Check URL length
        if (request.url && request.url.length > ddosConfig.maxUrlLength) {
            await this.ipBlacklistService.recordViolation(ip);
            throw new ForbiddenException('Request URL too long');
        }

        // Determine rate limits based on authentication
        let limit = 10;
        let ttl = 60000;

        try {
            const payload = AuthHelper.extractAndValidateToken(request);
            const role = payload?.role as RoleType;

            // Apply role-based limits for authenticated users
            if (role === RoleType.ADMIN) {
                limit = 100;
                ttl = 60000;
            } else if (role === RoleType.USER) {
                limit = 20;
                ttl = 60000;
            }
        } catch {
            // Unauthenticated users get strict limits
            limit = 10;
            ttl = 60000;
        }

        // Override tracker and throttlers
        const originalGetTracker = (this as any).getTracker?.bind(this);
        (this as any).getTracker = async () => ip;

        // Ensure throttlers is always an array
        const originalThrottlers = Array.isArray(this.throttlers) ? [...this.throttlers] : [];
        // Include name property to avoid 'undefined' in Redis keys
        this.throttlers = [{ name: 'default', limit, ttl }];

        try {
            const allowed = await super.canActivate(context);

            // If rate limit exceeded, record violation
            if (!allowed) {
                const wasBlocked = await this.ipBlacklistService.recordViolation(ip);
                if (wasBlocked) {
                    throw new ForbiddenException(
                        'Your IP address has been temporarily blocked due to excessive requests',
                    );
                }
            }

            return allowed;
        } catch (error) {
            // Record violation for any throttling errors
            if (error instanceof ForbiddenException) {
                await this.ipBlacklistService.recordViolation(ip);
            }
            throw error;
        } finally {
            if (originalGetTracker) {
                (this as any).getTracker = originalGetTracker;
            }
            this.throttlers = originalThrottlers;
        }
    }
}
