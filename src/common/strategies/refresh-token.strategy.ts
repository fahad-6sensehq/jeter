// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { ExtractJwt, Strategy } from 'passport-jwt';
// import { UserService } from '../../modules/user/user.service';
// import { appConfig } from '../app.config.js';

// @Injectable()
// export class AccessTokenStrategy extends PassportStrategy(Strategy, 'jwt-refresh') {
//     constructor(private readonly userService: UserService) {
//         super({
//             jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//             ignoreExpiration: false,
//             secretOrKey: appConfig.jwtSecret,
//         });
//     }

//     async validate(payload: any) {
//         const user: any = await this.userService.find(payload.id);

//         if (!user) {
//             throw new UnauthorizedException();
//         }

//         return {
//             id: user.id,
//             email: user.email,
//             roleName: user.roleName,
//         };
//     }
// }
