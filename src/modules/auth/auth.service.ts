import { Injectable, UnauthorizedException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { RoleType } from '../../common/enums/role.enum.js';
import { AuthHelper } from '../../common/instances/auth.helper.js';
import { ConstructObjectFromDto } from '../../common/instances/constructObjectFromDTO.js';
import { MAX_ACTIVE_SESSIONS } from '../../common/instances/global.constants.js';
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

        const validateCredentials = await this.usersService.validateCredentialsAndActiveSessions(loginDto.email);

        if (!validateCredentials) {
            throw new UnauthorizedException('Invalid email or password');
        }

        const isValidPassword = await AuthHelper.isPasswordMatched(loginDto.password, validateCredentials.password);

        if (!isValidPassword) {
            throw new UnauthorizedException('Invalid email or password');
        }

        if (validateCredentials._count.userSession >= MAX_ACTIVE_SESSIONS) {
            throw new UnauthorizedException('Maximum number of sessions reached');
        }

        const user = await this.usersService.findByEmailWithRole(loginDto.email);

        const { accessToken, refreshToken, sessionId } = AuthHelper.generateToken(user);

        await this.usersService.updateLastLoginAndActiveSessions(request as Request, user.id, sessionId);

        return {
            token: { accessToken, refreshToken },
            user,
        };
    }
}
