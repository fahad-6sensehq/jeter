import { Module } from '@nestjs/common';
import { RolePermissionController } from './rolePermission.controller.js';
import { RolePermissionService } from './rolePermission.service.js';

@Module({
    controllers: [RolePermissionController],
    providers: [RolePermissionService],
    exports: [RolePermissionService],
})
export class RolePermissionModule {}
