import { Injectable, UnauthorizedException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { RoleType } from '../../common/enums/role.enum.js';
import { AuthHelper } from '../../common/instances/auth.helper.js';
import { ConstructObjectFromDto } from '../../common/instances/constructObjectFromDTO.js';
import { UsersService } from '../users/users.service.js';
import { LoginDto } from './dto/login.dto.js';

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

    async login(request: Request) {
        const loginDto = plainToInstance(LoginDto, request.body) as LoginDto;

        const validateCredentials = await this.usersService.validateCredentials(loginDto.email);

        if (!validateCredentials) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isValidPassword = await AuthHelper.isPasswordMatched(loginDto.password, validateCredentials.password);

        if (!isValidPassword) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const user = await this.usersService.findByEmailWithRole(loginDto.email);

        const { accessToken, refreshToken, sessionId } = AuthHelper.generateToken(user);

        // Attach sessionId to request for interceptor to use
        (request as any).sessionId = sessionId;

        await this.usersService.updateLastLogin(user.id);

        return {
            token: { accessToken, refreshToken },
            user,
        };
    }
}
