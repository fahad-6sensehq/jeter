import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module.js';
import { EventsModule } from './modules/events/events.module.js';
import { PrismaModule } from './modules/prisma/prisma.module.js';
import { PermissionModule } from './modules/rbac/permission/permission.module.js';
import { RoleModule } from './modules/rbac/role/role.module.js';
import { RolePermissionModule } from './modules/rbac/rolePermission/rolePermission.module.js';
import { UserRoleModule } from './modules/rbac/userRole/userRole.module.js';
import { UsersModule } from './modules/users/users.module.js';
import { CacheModule } from './modules/cache/cache.module.js';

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
    ],
})
export class AppModule {}
