import { Module } from '@nestjs/common';
import { UserRoleController } from './userRole.controller.js';
import { UserRoleService } from './userRole.service.js';

@Module({
    controllers: [UserRoleController],
    providers: [UserRoleService],
    exports: [UserRoleService],
})
export class UserRoleModule {}
