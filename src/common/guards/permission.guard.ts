import { CanActivate, ExecutionContext, ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../../modules/users/users.service.js';
import { appConfig } from '../app.config.js';
import { NestHelper } from '../instances/NestHelper.js';
import { RolePermissions } from '../rolePermissions/index.js';

@Injectable()
export class PermissionGuard implements CanActivate {
    constructor(
        private reflector: Reflector,
        private jwt: JwtService,
        private readonly usersService: UsersService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const permissions = this.reflector.get<string[]>('permissions', context.getHandler());

        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;

        if (NestHelper.getInstance().isEmpty(authHeader) || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedException();
        }

        const token = authHeader.split(' ')[1];

        try {
            this.jwt.verify(token, { secret: appConfig.jwtSecret });
        } catch {
            throw new UnauthorizedException('Invalid token');
        }

        const payload: any = this.jwt.decode(token);
        if (!payload || !payload.sub || !payload.email) {
            throw new UnauthorizedException('Invalid token payload');
        }

        if (!permissions) return true;

        // Use token scopes if available
        let userPermissions: Set<string> = new Set();
        let inScopes: boolean = false;
        const rolePermissions = RolePermissions();

        for (const role of rolePermissions) {
            if (role.name === payload.role) {
                userPermissions = new Set(role.permissions);
                inScopes = permissions.some((perm) => userPermissions.has(perm));
                break;
            }
        }

        if (!inScopes) {
            throw new ForbiddenException('You are not authorized to access this resource');
        }

        request.user = {
            id: payload.sub,
            email: payload.email,
            role: payload.role,
            sessionId: payload.sessionId,
        };

        return true;

        // if (Array.isArray(payload.permissions)) {
        //     userPermissions = new Set(payload.permissions);
        //     inScopes = permissions.some((perm) => userPermissions.has(perm));

        //     if (inScopes) {
        //         request.user = {
        //             id: payload.id,
        //             email: payload.email,
        //             roleName: payload.roleName,
        //         };
        //         return true;
        //     }
        // }

        // Fallback: Fetch user from DB
        // const user: any = await this.usersService.findByEmailWithRole(payload.email);
        // if (!user) throw new UnauthorizedException();

        // userPermissions = new Set(user.permissions);
        // inScopes = permissions.some((perm) => userPermissions.has(perm));

        // if (!inScopes) throw new ForbiddenException();

        // request.user = {
        //     id: user.id,
        //     email: user.email,
        //     roleName: user.userRole.roleName,
        // };

        // return true;
    }
}
