import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateRoleDto } from './dto/createRole.dto.js';
import { RoleService } from './role.service.js';

@Controller('role')
export class RoleController {
    constructor(private readonly roleService: RoleService) {}

    @Post('create-default-role-permissions')
    createDefaultRolePermissions() {
        return this.roleService.createDefaultRolePermissions();
    }

    @Post()
    create(@Body() createRoleDto: CreateRoleDto) {
        return this.roleService.create(createRoleDto);
    }

    @Get('list')
    findAll(): Promise<any[]> {
        return this.roleService.findAll();
    }
}
