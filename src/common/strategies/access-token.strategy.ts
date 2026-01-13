// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { ExtractJwt, Strategy } from 'passport-jwt';
// import { UserService } from '../../modules/user/user.service';
// import { appConfig } from '../app.config.js';
// import { IUserPayload } from '../interfaces/userPayload.interface.js';

// @Injectable()
// export class AccessTokenStrategy extends PassportStrategy(Strategy, 'jwt') {
//     constructor(
//         // private readonly cacheService: CacheService,
//         private readonly userService: UserService,
//     ) {
//         super({
//             jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//             secretOrKey: appConfig.jwtSecret,
//         });
//     }

//     async validate(payload: any): Promise<IUserPayload> {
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
