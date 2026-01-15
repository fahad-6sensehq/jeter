import { Module } from '@nestjs/common';
import { JwtGlobalModule } from '../jwtGlobal/jwtGlobal.module.js';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

@Module({
    imports: [JwtGlobalModule],
    controllers: [AuthController],
    providers: [AuthService],
    exports: [AuthService],
})
export class AuthModule {}
