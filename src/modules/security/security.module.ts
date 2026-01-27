import { Module } from '@nestjs/common';
import { CacheModule } from '../cache/cache.module.js';
import { IpBlacklistService } from './ip-blacklist.service.js';
import { SecurityController } from './security.controller.js';

@Module({
    imports: [CacheModule],
    controllers: [SecurityController],
    providers: [IpBlacklistService],
    exports: [IpBlacklistService],
})
export class SecurityModule {}
