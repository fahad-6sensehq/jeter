import { Inject, Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import { Redis } from 'ioredis';
import { appConfig } from '../../common/config/app.config.js';
import { REDIS_PUB_CLIENT } from './redis.providers.js';

@Injectable()
export class PublisherService implements OnModuleDestroy {
    private readonly logger = new Logger(PublisherService.name);
    private readonly namespace = appConfig.namespace;

    constructor(@Inject(REDIS_PUB_CLIENT) private readonly pubClient: Redis) {}

    async publish(channel: string, message: any): Promise<number> {
        const channelName = this.namespace + channel;
        const serialized = JSON.stringify(message);
        const subscribers = await this.pubClient.publish(channelName, serialized);
        this.logger.log(`Published message to channel: ${channelName}, subscribers: ${subscribers}`);
        return subscribers;
    }

    async onModuleDestroy(): Promise<void> {
        await this.pubClient.quit();
        this.logger.log('PublisherService Redis client disconnected');
    }
}
