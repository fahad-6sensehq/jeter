import { Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { RequirePermissions } from '../../common/decorators/require-permission.decorator.js';
import { IpBlacklistService } from './ip-blacklist.service.js';

@Controller('security')
export class SecurityController {
    constructor(private readonly ipBlacklistService: IpBlacklistService) {}

    @Get('blacklist')
    @RequirePermissions('security:blacklist:read')
    async getBlacklist() {
        return await this.ipBlacklistService.getAllBlacklistedIps();
    }

    @Post('blacklist/:ip')
    @RequirePermissions('security:blacklist:create')
    async blacklistIp(@Param('ip') ip: string) {
        await this.ipBlacklistService.blacklistIp(ip, 'Manual block by admin');
        return { message: `IP ${ip} has been blacklisted` };
    }

    @Delete('blacklist/:ip')
    @RequirePermissions('security:blacklist:delete')
    async unblockIp(@Param('ip') ip: string) {
        await this.ipBlacklistService.unblockIp(ip);
        return { message: `IP ${ip} has been unblocked` };
    }

    @Get('violations/:ip')
    @RequirePermissions('security:violations:read')
    async getViolations(@Param('ip') ip: string) {
        const count = await this.ipBlacklistService.getViolationCount(ip);
        return { ip, violationCount: count };
    }
}
