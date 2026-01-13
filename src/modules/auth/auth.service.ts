import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RoleType } from '../../common/enums/role.enum.js';
import { AuthHelper } from '../../common/instances/auth.helper.js';
import { ConstructObjectFromDto } from '../../common/instances/constructObjectFromDTO.js';
import { UsersService } from '../users/users.service.js';

@Injectable()
export class AuthService {
    constructor(private readonly usersService: UsersService) {}

    async mainAdminRegister(registerDto: any) {
        const user = await ConstructObjectFromDto.constructRegisterUserDto(registerDto, RoleType.ADMIN);

        return await this.usersService.createUser(user);
    }

    async register(registerDto: any) {
        const user = await ConstructObjectFromDto.constructRegisterUserDto(registerDto, RoleType.USER);

        return await this.usersService.createUser(user);
    }

    async login(loginDto: any) {
        const isValidUser = await this.usersService.isValidUser(loginDto.email);

        if (!isValidUser) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isValidPassword = await AuthHelper.isPasswordMatched(loginDto.password, isValidUser.password);

        if (!isValidPassword) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const user = await this.usersService.findByEmailWithRole(loginDto.email);

        const accessTokenExpiresIn = 1 * 60 * 60; // 1 hour
        const refreshTokenExpiresIn = 1 * 24 * 60 * 60; // 1 days

        const token = AuthHelper.generateToken(user, accessTokenExpiresIn, refreshTokenExpiresIn);

        return {
            token,
            user,
        };
    }
}
