import { Body, Controller, Delete, Get, Param, Post, Sse } from '@nestjs/common';
import { Observable } from 'rxjs';
import { CacheService } from './cache.service.js';
import { PublisherService } from './publisher.service.js';
import { SubscriberService } from './subscriber.service.js';

@Controller('cache')
export class CacheController {
    constructor(
        private readonly cacheService: CacheService,
        private readonly publisherService: PublisherService,
        private readonly subscriberService: SubscriberService,
    ) {}

    @Get('all-caches')
    getAllCaches(): Promise<any> {
        return this.cacheService.getAllCaches();
    }

    @Get('reset')
    reset(): Promise<any> {
        return this.cacheService.reset();
    }

    @Delete(':key')
    delete(@Param('key') key: string): Promise<any> {
        return this.cacheService.delete(key);
    }

    @Get(':key')
    get(@Param('key') key: string): Promise<any> {
        return this.cacheService.get(key);
    }

    @Post('publish/:channel')
    async publish(
        @Param('channel') channel: string,
        @Body() message: any,
    ): Promise<{ success: boolean; subscribers: number }> {
        const subscribers = await this.publisherService.publish(channel, message);
        return { success: true, subscribers };
    }

    @Sse('subscribe/:channel')
    subscribe(@Param('channel') channel: string): Observable<{ data: any }> {
        return new Observable((observer) => {
            const subscription = this.subscriberService.subscribe(channel).subscribe({
                next: (message) => {
                    observer.next({ data: message });
                },
                error: (error) => {
                    observer.error(error);
                },
                complete: () => {
                    observer.complete();
                },
            });

            // Cleanup on client disconnect
            return () => {
                subscription.unsubscribe();
            };
        });
    }
}
