import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthHelper } from '../instances/auth.helper.js';
import { RolePermissions } from '../rolePermissions/index.js';

@Injectable()
export class PermissionGuard implements CanActivate {
    constructor(private reflector: Reflector) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const permissions = this.reflector.get<string[]>('permissions', context.getHandler());

        const request = context.switchToHttp().getRequest();
        const payload = AuthHelper.extractAndValidateToken(request);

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
