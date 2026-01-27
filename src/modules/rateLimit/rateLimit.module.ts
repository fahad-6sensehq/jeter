import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { Redis } from 'ioredis';
import { CacheModule } from '../cache/cache.module.js';
import { REDIS_RATE_LIMIT_CLIENT } from '../cache/redis.providers.js';
import { ThrottlerRedisStorageService } from './throttler-redis-storage.service.js';

@Module({
    imports: [
        CacheModule,
        ThrottlerModule.forRootAsync({
            inject: [REDIS_RATE_LIMIT_CLIENT],
            useFactory: (redisClient: Redis) => {
                const throttlersConfig = [
                    {
                        name: 'default',
                        ttl: 60000,
                        limit: 10,
                    },
                ];

                if (redisClient && typeof redisClient === 'object') {
                    console.log('Redis client available, using Redis storage for rate limiting');
                    return {
                        throttlers: throttlersConfig,
                        storage: new ThrottlerRedisStorageService(redisClient),
                    };
                }

                console.log('Redis client not available, using in-memory storage for rate limiting');
                return {
                    throttlers: throttlersConfig,
                };
            },
        }),
    ],
    providers: [],
    exports: [ThrottlerModule],
})
export class RateLimitModule {}
