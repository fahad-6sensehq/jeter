import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreatePermissionDto } from './dto/createPermission.dto.js';
import { PermissionService } from './permission.service.js';

@Controller('permission')
export class PermissionController {
    constructor(private readonly permissionService: PermissionService) {}

    @Post()
    create(@Body() createPermissionDto: CreatePermissionDto) {
        return this.permissionService.create(createPermissionDto);
    }

    @Get()
    findAll() {
        return this.permissionService.findAll();
    }
}
