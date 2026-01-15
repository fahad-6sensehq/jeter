import { BullModule } from '@nestjs/bullmq';
import { Global, Module } from '@nestjs/common';
import { EVENT_QUEUE } from './queue.provider.js';

// Redis connection config - matches the config in redis.providers.ts
const redisConfig = {
    host: process.env.REDIS_HOST || 'localhost',
    port: parseInt(process.env.REDIS_PORT || '6379', 10),
};

@Global()
@Module({
    imports: [
        BullModule.forRoot({
            connection: redisConfig,
        }),
        BullModule.registerQueue({
            name: EVENT_QUEUE,
        }),
    ],
    exports: [BullModule],
})
export class QueueModule {}
