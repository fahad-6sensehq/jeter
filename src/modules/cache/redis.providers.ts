import { Provider } from '@nestjs/common';
import { Redis } from 'ioredis';

export const REDIS_CACHE_CLIENT = 'REDIS_CACHE_CLIENT';
export const REDIS_PUB_CLIENT = 'REDIS_PUB_CLIENT';
export const REDIS_SUB_CLIENT = 'REDIS_SUB_CLIENT';
export const REDIS_RATE_LIMIT_CLIENT = 'REDIS_RATE_LIMIT_CLIENT';

const redisConfig = {
    host: 'localhost',
    port: 6379,
};

export const redisProviders: Provider[] = [
    {
        provide: REDIS_CACHE_CLIENT,
        useFactory: (): Redis => {
            const client = new Redis(redisConfig);
            client.on('error', (error) => {
                console.error('Redis Cache Client Error:', error);
            });
            return client;
        },
    },
    {
        provide: REDIS_PUB_CLIENT,
        useFactory: (): Redis => {
            const client = new Redis(redisConfig);
            client.on('error', (error) => {
                console.error('Redis Publisher Client Error:', error);
            });
            return client;
        },
    },
    {
        provide: REDIS_SUB_CLIENT,
        useFactory: (): Redis => {
            const client = new Redis(redisConfig);
            client.on('error', (error) => {
                console.error('Redis Subscriber Client Error:', error);
            });
            return client;
        },
    },
    {
        provide: REDIS_RATE_LIMIT_CLIENT,
        useFactory: (): Redis => {
            const client = new Redis(redisConfig);
            client.on('error', (error) => {
                console.error('Redis Rate Limit Client Error:', error);
            });
            return client;
        },
    },
];
