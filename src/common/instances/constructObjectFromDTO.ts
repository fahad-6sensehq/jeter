import { RoleType } from '../enums/role.enum.js';
import { AuthHelper } from './auth.helper.js';
import { ExceptionHelper } from './exception.helper.js';

export class ConstructObjectFromDto {
    static async constructRegisterUserDto(registerDto: any, role: RoleType) {
        const errors = await AuthHelper.validatePassword(registerDto.password);

        if (errors.length > 0) {
            ExceptionHelper.unauthorizedException(errors.join(', '));
        }

        const hashedPassword = await AuthHelper.hashPassword(registerDto.password);
        return {
            email: registerDto.email,
            password: hashedPassword,
            role,
        };
    }

    static constructCreateUserDto(createUserDto: any) {
        return {
            email: createUserDto.email,
            password: createUserDto.password,
            status: 'invited',
        };
    }
}
