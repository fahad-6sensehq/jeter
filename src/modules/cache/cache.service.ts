import { Injectable, Logger } from '@nestjs/common';
import { Redis } from 'ioredis';

@Injectable()
export class CacheService {
    private readonly logger = new Logger(CacheService.name);
    private readonly namespace = 'beta:';
    private readonly redisClient: Redis;
    private readonly pubClient: Redis;

    constructor() {
        this.redisClient = new Redis({ host: 'localhost', port: 6379 });
        this.pubClient = new Redis({ host: 'localhost', port: 6379 });
    }

    async get<T = any>(key: string): Promise<T | null> {
        const data = await this.redisClient.get(this.namespace + key);
        if (!data) return null;

        try {
            const parsed = JSON.parse(data);
            return parsed as T;
        } catch {
            return data as T;
        }
    }

    async set(key: string, value: any, ttlSeconds: number = 3600): Promise<void> {
        const serialized = JSON.stringify(value);

        await this.redisClient.set(this.namespace + key, serialized, 'EX', ttlSeconds);
    }

    async delete(key: string): Promise<void> {
        await this.redisClient.del(this.namespace + key);
    }

    async getAllCaches(): Promise<{ key: string; value: any; ttl?: number }[]> {
        const result: { key: string; value: any; ttl?: number }[] = [];
        let cursor = 0;

        do {
            const [nextCursor, keys] = await this.redisClient.scan(cursor, 'MATCH', `${this.namespace}*`, 'COUNT', 100);
            cursor = Number(nextCursor);

            if (keys.length > 0) {
                const values = await Promise.all(keys.map((k) => this.redisClient.get(k)));
                const ttls = await Promise.all(keys.map((k) => this.redisClient.ttl(k)));

                values.forEach((v, i) => {
                    try {
                        result.push({
                            key: keys[i].replace(this.namespace, ''),
                            value: JSON.parse(v ?? '{}'),
                            ttl: ttls[i] >= 0 ? ttls[i] : undefined, // -1 = no expiry
                        });
                    } catch {
                        result.push({
                            key: keys[i].replace(this.namespace, ''),
                            value: v,
                            ttl: ttls[i] >= 0 ? ttls[i] : undefined,
                        });
                    }
                });
            }
        } while (cursor !== 0);

        return result;
    }

    async reset(): Promise<void> {
        let cursor = 0;

        do {
            const [nextCursor, keys] = await this.redisClient.scan(cursor, 'MATCH', `${this.namespace}*`, 'COUNT', 100);
            cursor = Number(nextCursor);

            if (keys.length > 0) await this.redisClient.del(...keys);
        } while (cursor !== 0);
    }

    // async publish(channel: string, message: any): Promise<number> {
    //     const channelName = this.namespace + channel;
    //     const serialized = JSON.stringify(message);
    //     const subscribers = await this.pubClient.publish(channelName, serialized);
    //     this.logger.log(`Published message to channel: ${channelName}, subscribers: ${subscribers}`);
    //     return subscribers;
    // }
}
