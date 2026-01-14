import { Body, Controller, Get, Post } from '@nestjs/common';
import { UsersService } from './users.service.js';

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) {}

    @Post('create')
    async createUser(@Body() user: any) {
        return this.usersService.createUser(user);
    }

    @Get()
    async findAll() {
        return this.usersService.findAll();
    }
}
