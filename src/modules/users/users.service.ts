import { Injectable, Logger } from '@nestjs/common';
import { PrismaClient } from 'generated/prisma/client.js';
import { ConstructObjectFromDto } from '../../common/instances/constructObjectFromDTO.js';
import { ConstructResponseObject } from '../../common/instances/constructResponseObject.js';
import { ExceptionHelper } from '../../common/instances/exception.helper.js';
import { EventsService } from '../../modules/events/events.service.js';
import { PrismaService } from '../../modules/prisma/prisma.service.js';
import { CacheService } from '../cache/cache.service.js';

@Injectable()
export class UsersService {
    logger = new Logger(UsersService.name);

    constructor(
        private readonly prisma: PrismaService,
        private readonly eventsService: EventsService,
        private readonly cacheService: CacheService,
    ) {}

    async createUser(createUserDto: any) {
        const isEmailExists = await this.isEmailExists(createUserDto.email);

        if (isEmailExists) {
            ExceptionHelper.badRequestException('Email already exists.');
        }

        const role = await this.prisma.role.findUnique({
            where: { name: createUserDto.role },
        });

        if (!role) {
            ExceptionHelper.notFoundException('Role not found.');
        }

        const userData = ConstructObjectFromDto.constructCreateUserDto(createUserDto);

        const createdUser = await this.prisma.$transaction(async (tx: PrismaClient) => {
            const createdUser = await tx.user.create({
                data: userData,
            });

            await tx.userRole.create({
                data: { userId: createdUser.id, roleId: role.id },
            });

            return createdUser;
        });

        return ConstructResponseObject.constructCreateUserResponse(createdUser);
    }

    async findByEmailWithRole(email: string): Promise<any> {
        this.logger.log(`Finding user by email: ${email}`);

        // Single query to fetch user with role and permissions (excluding password)
        const user = await this.prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                userRole: {
                    select: {
                        roleId: true,
                        role: {
                            select: {
                                id: true,
                                name: true,
                                description: true,
                                status: true,
                                // rolePermission: {
                                //     select: {
                                //         permission: {
                                //             select: {
                                //                 name: true,
                                //             },
                                //         },
                                //     },
                                // },
                            },
                        },
                    },
                },
            },
        });

        if (!user) {
            ExceptionHelper.notFoundException('User not found.');
        }

        if (!user.userRole) {
            ExceptionHelper.badRequestException('User has no role assigned.');
        }

        const role = user.userRole.role;
        // const rolePermissions = role.rolePermission;

        // if (!rolePermissions || rolePermissions.length === 0) {
        //     ExceptionHelper.badRequestException('Role has no permissions assigned.');
        // }

        // const permissionNames = rolePermissions.map((rp) => rp.permission.name);

        // Destructure to exclude userRole from the response
        const { userRole, ...userWithoutRole } = user;

        return {
            ...userWithoutRole,
            role: role.name,
            // permissions: permissionNames,
        };
    }

    async isEmailExists(email: string): Promise<boolean> {
        const user = await this.prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
            },
        });

        return user ? true : false;
    }

    async validateCredentials(email: string): Promise<any> {
        return await this.prisma.user.findUnique({
            where: { email },
            select: {
                id: true,
                email: true,
                password: true,
            },
        });
    }

    async findAll() {
        const cachedUsers = await this.cacheService.get('users');

        if (cachedUsers) {
            this.logger.log('Users fetched from cache');
            return cachedUsers;
        }

        const users = await this.prisma.user.findMany({
            select: {
                id: true,
                email: true,
                createdAt: true,
                updatedAt: true,
            },
        });

        await this.cacheService.set('users', users);
        this.logger.log('Users fetched from database');

        return users;
    }

    async updateLastLogin(userId: string) {
        await this.prisma.user.update({
            where: { id: userId },
            data: { lastLogin: new Date() },
        });
    }
}
