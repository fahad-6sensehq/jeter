import { Body, Controller, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('main-admin-register')
    async mainAdminRegister(@Body() registerDto: any) {
        return this.authService.mainAdminRegister(registerDto);
    }

    @Post('register')
    async register(@Body() registerDto: any) {
        return this.authService.register(registerDto);
    }

    @Post('login')
    async login(@Req() request: Request) {
        return this.authService.login(request);
    }
}
