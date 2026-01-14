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
}
