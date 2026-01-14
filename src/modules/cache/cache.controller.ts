import { Controller, Delete, Get, Param } from '@nestjs/common';
import { CacheService } from './cache.service.js';

@Controller('cache')
export class CacheController {
    constructor(private readonly cacheService: CacheService) {}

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

    // @Post('publish/:channel')
    // async publish(
    //     @Param('channel') channel: string,
    //     @Body() message: any,
    // ): Promise<{ success: boolean; subscribers: number }> {
    //     const subscribers = await this.cacheService.publish(channel, message);
    //     return { success: true, subscribers };
    // }

    // @Sse('subscribe/:channel')
    // subscribe(@Param('channel') channel: string): Observable<{ data: any }> {
    //     if (!channel || channel.trim() === '') {
    //         throw new BadRequestException('Channel is required and cannot be empty');
    //     }

    //     if (channel !== 'notifications') {
    //         throw new BadRequestException('Channel is not allowed');
    //     }

    //     return new Observable((observer) => {
    //         const subscription = this.pubSubService.subscribe(channel).subscribe({
    //             next: (message) => {
    //                 observer.next({ data: message });
    //             },
    //             error: (error) => {
    //                 observer.error(error);
    //             },
    //             complete: () => {
    //                 observer.complete();
    //             },
    //         });

    //         // Cleanup on client disconnect
    //         return () => {
    //             subscription.unsubscribe();
    //         };
    //     });
    // }
}
