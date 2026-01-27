import { Inject, Injectable, Logger } from '@nestjs/common';
import { Redis } from 'ioredis';
import { appConfig } from '../../common/config/app.config.js';
import { ddosConfig } from '../../common/config/ddos.config.js';
import { REDIS_CACHE_CLIENT } from '../cache/redis.providers.js';
import { IIpViolation } from './Interfaces/ipViolation.interface.js';

@Injectable()
export class IpBlacklistService {
    private readonly logger = new Logger(IpBlacklistService.name);
    private readonly namespace = appConfig.namespace;
    private readonly blacklistKeyPrefix = 'ddos:blacklist:';
    private readonly violationKeyPrefix = 'ddos:violations:';

    constructor(@Inject(REDIS_CACHE_CLIENT) private readonly redisClient: Redis) {}

    /**
     * Check if an IP is blacklisted
     */
    async isBlacklisted(ip: string): Promise<boolean> {
        if (!ddosConfig.enabled) return false;

        const key = this.blacklistKeyPrefix + ip;
        const result = await this.redisClient.get(this.namespace + key);
        return result !== null;
    }

    /**
     * Add an IP to the blacklist
     */
    async blacklistIp(ip: string, reason: string = 'Rate limit violations'): Promise<void> {
        if (!ddosConfig.enabled) return;

        const key = this.blacklistKeyPrefix + ip;
        const blacklistData = {
            ip,
            blockedAt: Date.now(),
            reason,
            expiresAt: Date.now() + ddosConfig.blockDuration * 1000,
        };

        await this.redisClient.set(this.namespace + key, JSON.stringify(blacklistData), 'EX', ddosConfig.blockDuration);

        this.logger.warn(`IP ${ip} blacklisted: ${reason}`);
    }

    /**
     * Remove an IP from the blacklist (manual unblock)
     */
    async unblockIp(ip: string): Promise<void> {
        const key = this.blacklistKeyPrefix + ip;
        await this.redisClient.del(this.namespace + key);
        await this.redisClient.del(this.namespace + this.violationKeyPrefix + ip);
        this.logger.log(`IP ${ip} unblocked`);
    }

    /**
     * Record a violation for an IP
     */
    async recordViolation(ip: string): Promise<boolean> {
        if (!ddosConfig.enabled || !ddosConfig.autoBlockEnabled) return false;

        const key = this.violationKeyPrefix + ip;
        const existing = await this.redisClient.get(this.namespace + key);

        let violation: IIpViolation;
        const now = Date.now();

        if (existing) {
            violation = JSON.parse(existing);
            violation.count += 1;
            violation.lastViolation = now;
        } else {
            violation = {
                count: 1,
                firstViolation: now,
                lastViolation: now,
            };
        }

        // Store violation count (expires after 1 hour)
        await this.redisClient.set(this.namespace + key, JSON.stringify(violation), 'EX', 3600);

        // Auto-block if threshold exceeded
        if (violation.count >= ddosConfig.autoBlockThreshold) {
            await this.blacklistIp(ip, `Exceeded violation threshold: ${violation.count}`);
            return true;
        }

        return false;
    }

    /**
     * Get violation count for an IP
     */
    async getViolationCount(ip: string): Promise<number> {
        const key = this.violationKeyPrefix + ip;
        const existing = await this.redisClient.get(this.namespace + key);

        if (!existing) return 0;

        const violation: IIpViolation = JSON.parse(existing);
        return violation.count;
    }

    /**
     * Get all blacklisted IPs (for admin dashboard)
     */
    async getAllBlacklistedIps(): Promise<Array<{ ip: string; blockedAt: number; reason: string }>> {
        const result: Array<{ ip: string; blockedAt: number; reason: string }> = [];
        let cursor = 0;

        do {
            const [nextCursor, keys] = await this.redisClient.scan(
                cursor,
                'MATCH',
                `${this.namespace}${this.blacklistKeyPrefix}*`,
                'COUNT',
                100,
            );
            cursor = Number(nextCursor);

            if (keys.length > 0) {
                const values = await Promise.all(keys.map((k) => this.redisClient.get(k)));

                values.forEach((v, i) => {
                    if (v) {
                        try {
                            const data = JSON.parse(v);
                            result.push({
                                ip: keys[i].replace(this.namespace + this.blacklistKeyPrefix, ''),
                                blockedAt: data.blockedAt,
                                reason: data.reason,
                            });
                        } catch (e) {
                            this.logger.error(`Error parsing blacklist data for ${keys[i]}: ${e}`);
                        }
                    }
                });
            }
        } while (cursor !== 0);

        return result;
    }
}
