import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserRoleDto } from './dto/createUserRole.dto.js';
import { UserRoleService } from './userRole.service.js';

@Controller('user-role')
export class UserRoleController {
    constructor(private readonly userRoleService: UserRoleService) {}

    @Post()
    create(@Body() createUserRoleDto: CreateUserRoleDto) {
        return this.userRoleService.create(createUserRoleDto);
    }
}
