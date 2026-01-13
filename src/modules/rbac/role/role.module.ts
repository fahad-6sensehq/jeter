import { Module } from '@nestjs/common';
import { PermissionModule } from '../permission/permission.module.js';
import { RolePermissionModule } from '../rolePermission/rolePermission.module.js';
import { RoleController } from './role.controller.js';
import { RoleService } from './role.service.js';

@Module({
    imports: [PermissionModule, RolePermissionModule],
    controllers: [RoleController],
    providers: [RoleService],
    exports: [RoleService],
})
export class RoleModule {}
