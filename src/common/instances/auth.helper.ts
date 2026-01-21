import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { appConfig } from '../app.config.js';
import { generateUUID } from '../utils/generateUUID.js';
import { ONE_HOUR_IN_SECONDS, THREE_DAYS_IN_SECONDS } from './global.constants.js';
import { NestHelper } from './NestHelper.js';

export class AuthHelper {
    private static jwtService = new JwtService();

    static generateToken = (user: any) => {
        const sessionId = generateUUID();

        const accessToken = this.generateAccessToken(user, ONE_HOUR_IN_SECONDS, sessionId);
        const refreshToken = this.generateRefreshToken(user, THREE_DAYS_IN_SECONDS, sessionId);
        
        return { accessToken, refreshToken, sessionId };
    };

    static generateAccessToken = (user: any, accessTokenExpiresIn: number, sessionId: string): string => {
        return this.jwtService.sign(
            {
                sub: user.id,
                email: user.email,
                role: user.role,
                sessionId: sessionId,
            },
            { expiresIn: accessTokenExpiresIn, secret: appConfig.jwtSecret },
        );
    };

    static generateRefreshToken = (user: any, refreshTokenExpiresIn: number, sessionId: string): string => {
        return this.jwtService.sign(
            {
                sub: user.id,
                email: user.email,
                sessionId: sessionId,
                lastLogin: user.lastLogin,
            },
            { expiresIn: refreshTokenExpiresIn, secret: appConfig.jwtSecret },
        );
    };

    static isPasswordMatched = async (password: string, userPass: string): Promise<boolean> => {
        return await bcrypt.compare(password, userPass);
    };

    static hashPassword = async (password: string): Promise<string> => {
        return await bcrypt.hash(password, 12);
    };

    static validatePassword = async (password: string): Promise<string[]> => {
        const errors: string[] = [];

        if (password.length < 8) errors.push('Password must be at least 8 characters long.');
        if (!/[A-Z]/.test(password)) errors.push('Password must have at least one uppercase letter.');
        if (!/[a-z]/.test(password)) errors.push('Password must have at least one lowercase letter.');
        if (!/\d/.test(password)) errors.push('Password must have at least one number.');
        // if (!/[#?!@$%^&*-]/.test(password)) errors.push('Password must have at least one special character.');

        return errors.length > 0 ? errors : [];
    };

    static extractAndValidateToken(request: any): any {
        const authHeader = request.headers.authorization;

        if (!authHeader) {
            throw new UnauthorizedException('Authorization header is missing or invalid');
        }

        if (NestHelper.getInstance().isEmpty(authHeader) || !authHeader.startsWith('Bearer ')) {
            throw new UnauthorizedException('Authorization header is missing or invalid');
        }

        const token = authHeader.split(' ')[1];

        try {
            this.jwtService.verify(token, { secret: appConfig.jwtSecret });
        } catch {
            throw new UnauthorizedException('Invalid token');
        }

        const payload: any = this.jwtService.decode(token);
        if (!payload || !payload.sub || !payload.email) {
            throw new UnauthorizedException('Invalid token payload');
        }

        return payload;
    }
}
