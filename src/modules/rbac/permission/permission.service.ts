import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../modules/prisma/prisma.service.js';
import { CreatePermissionDto } from './dto/createPermission.dto.js';

@Injectable()
export class PermissionService {
    constructor(private readonly prisma: PrismaService) {}

    async create(createPermissionDto: CreatePermissionDto) {
        return await this.prisma.permission.create({
            data: createPermissionDto,
        });
    }

    async findAll() {
        return await this.prisma.permission.findMany();
    }

    async findByName(name: string) {
        return this.prisma.permission.findUnique({ where: { name } });
    }
}
