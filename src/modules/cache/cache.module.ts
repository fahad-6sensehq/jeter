import { Global, Module } from '@nestjs/common';
import { CacheController } from './cache.controller.js';
import { CacheService } from './cache.service.js';
import { PublisherService } from './publisher.service.js';
import { redisProviders } from './redis.providers.js';
import { SubscriberService } from './subscriber.service.js';

@Global()
@Module({
    controllers: [CacheController],
    providers: [...redisProviders, CacheService, PublisherService, SubscriberService],
    exports: [CacheService, PublisherService, SubscriberService, ...redisProviders],
})
export class CacheModule {}
