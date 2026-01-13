import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateUserRoleDto } from './dto/createUserRole.dto.js';

@Injectable()
export class UserRoleService {
    constructor(private readonly prisma: PrismaService) {}

    async create(createUserRoleDto: CreateUserRoleDto) {
        return await this.prisma.userRole.create({
            data: createUserRoleDto,
        });
    }
}
