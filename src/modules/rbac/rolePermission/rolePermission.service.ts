import { Injectable } from '@nestjs/common';
import { DefaultStatusEnum } from '../../../common/enums/status.enum.js';
import { PrismaService } from '../../../modules/prisma/prisma.service.js';
import { CreateRolePermissionDto } from './dto/createRolePermission.dto.js';

@Injectable()
export class RolePermissionService {
    constructor(private readonly prisma: PrismaService) {}

    async create(createRolePermissionDto: CreateRolePermissionDto) {
        const rolePermissionObj = {
            roleId: createRolePermissionDto.roleId,
            permissionId: createRolePermissionDto.permissionId,
            status: DefaultStatusEnum.ACTIVE,
        };

        const rolePermissionExists = await this.prisma.rolePermission.findMany({
            where: rolePermissionObj,
        });

        if (rolePermissionExists.length > 0) {
            return rolePermissionExists[0];
        }

        const rolePermission = await this.prisma.rolePermission.create({
            data: rolePermissionObj,
        });

        return rolePermission;
    }

    // findAll() {
    //     return `This action returns all rolePermission`;
    // }

    // findOne(id: number) {
    //     return `This action returns a #${id} rolePermission`;
    // }

    // update(id: number, updateRolePermissionDto: UpdateRolePermissionDto) {
    //     return `This action updates a #${id} rolePermission`;
    // }

    // remove(id: number) {
    //     return `This action removes a #${id} rolePermission`;
    // }
}
