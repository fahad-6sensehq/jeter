import { BadRequestException, Injectable } from '@nestjs/common';
import fs from 'fs';
import path from 'path';
import { DefaultStatusEnum } from '../../../common/enums/status.enum.js';
import { ExceptionHelper } from '../../../common/instances/exception.helper.js';
import { RolePermissions } from '../../../common/rolePermissions/index.js';
import { PrismaService } from '../../prisma/prisma.service.js';
import { PermissionService } from '../permission/permission.service.js';
import { RolePermissionService } from '../rolePermission/rolePermission.service.js';
import { CreateRoleDto } from './dto/createRole.dto.js';

@Injectable()
export class RoleService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly permissionService: PermissionService,
        private readonly rolePermissionService: RolePermissionService,
    ) {}

    async createDefaultRolePermissions() {
        const rolePermissions = RolePermissions();

        if (rolePermissions.length === 0) {
            ExceptionHelper.badRequestException('role permissions not found');
        }

        for (const role of rolePermissions) {
            await this.createRolesAndAddPermission(role.name, role.permissions);
        }

        // await this.createSystemRole();

        return { message: 'Role and permissions created and system user created' };
    }

    async create(createRoleDto: CreateRoleDto): Promise<any> {
        try {
            return await this.prisma.role.create({
                data: createRoleDto,
            });
        } catch (error) {
            // ExceptionHelper.handlePrismaException(error);
            new BadRequestException(error);
        }
    }

    async createRolesAndAddPermission(name: string, permissions: string[]): Promise<void> {
        const roleExists = await this.prisma.role.findMany({ where: { name } });
        let role: any;
        if (roleExists.length === 0) {
            role = await this.create({
                name,
                status: DefaultStatusEnum.ACTIVE,
                description: `Default role for ${name}`,
            });
        } else {
            role = roleExists[0];
        }
        await this.assignPermissionToRole(role.id, permissions);
    }

    async assignPermissionToRole(roleId: string, permissions: string[]): Promise<void> {
        for (const permission of permissions) {
            let permissionObj = await this.permissionService.findByName(permission);

            if (!permissionObj) {
                permissionObj = await this.permissionService.create({
                    name: permission,
                    status: DefaultStatusEnum.ACTIVE,
                    description: `Default permission for ${permission}`,
                });
            }

            await this.rolePermissionService.create({
                roleId: roleId,
                permissionId: permissionObj.id,
            });
        }
        return;
    }

    async findByName(role: string): Promise<any> {
        return await this.prisma.role.findUnique({ where: { name: role } });
    }

    async findAll(): Promise<any[]> {
        return await this.prisma.role.findMany({
            select: {
                id: true,
                name: true,
                rolePermission: {
                    select: {
                        permission: {
                            select: {
                                name: true,
                            },
                        },
                    },
                },
            },
        });
    }

    // async createSystemRole() {
    //     const SYSTEM_USER_EMAIL = 'ai@htv.com';

    //     // Check if system user already exists
    //     let systemUser = await this.usersService.findByEmail(SYSTEM_USER_EMAIL);

    //     if (!systemUser) {
    //         // Create system user if it doesn't exist
    //         systemUser = await this.usersService.create(
    //             {
    //                 email: SYSTEM_USER_EMAIL,
    //                 name: 'System',
    //                 status: UserStatus.ACTIVE,
    //                 password: '',
    //             },
    //             {
    //                 roleName: RoleType.FUND_PARTNER,
    //             },
    //         );
    //     }

    //     // Store system user id in the getSystemUser.ts file
    //     if (systemUser?.id) {
    //         await this.updateSystemUserIdFile(systemUser.id);
    //     }

    //     return systemUser;
    // }

    async updateSystemUserIdFile(userId: string): Promise<void> {
        try {
            const filePath = path.join(process.cwd(), 'src', 'common', 'utils', 'getSystemUser.ts');

            const fileContent = `export const getSystemUserId = () => {
                return '${userId}';
            };`;

            fs.writeFileSync(filePath, fileContent, 'utf8');

            return;
        } catch (error) {
            console.error('Error updating system user ID file:', error);
            throw new BadRequestException('Failed to update system user ID file');
        }
    }
}
