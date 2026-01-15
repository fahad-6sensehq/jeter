import { Module } from '@nestjs/common';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { RateLimitGuard } from './common/guards/rateLimit.guard.js';
import { LoggerInterceptor } from './common/interceptor/logger.interceptor.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { CacheModule } from './modules/cache/cache.module.js';
import { EventsModule } from './modules/events/events.module.js';
import { PrismaModule } from './modules/prisma/prisma.module.js';
import { RateLimitModule } from './modules/rateLimit/rateLimit.module.js';
import { PermissionModule } from './modules/rbac/permission/permission.module.js';
import { RoleModule } from './modules/rbac/role/role.module.js';
import { RolePermissionModule } from './modules/rbac/rolePermission/rolePermission.module.js';
import { UserRoleModule } from './modules/rbac/userRole/userRole.module.js';
import { UsersModule } from './modules/users/users.module.js';

@Module({
    imports: [
        AuthModule,
        PrismaModule,
        UsersModule,
        EventsModule,
        PermissionModule,
        RoleModule,
        RolePermissionModule,
        UserRoleModule,
        CacheModule,
        RateLimitModule,
    ],
    providers: [
        {
            provide: APP_INTERCEPTOR,
            useClass: LoggerInterceptor,
        },
        {
            provide: APP_GUARD,
            useClass: RateLimitGuard,
        },
    ],
})
export class AppModule {}
