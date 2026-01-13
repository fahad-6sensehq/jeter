import { Global, Module } from '@nestjs/common';
import { EventsModule } from '../../modules/events/events.module.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

@Global()
@Module({
    imports: [EventsModule],
    controllers: [UsersController],
    providers: [UsersService],
    exports: [UsersService],
})
export class UsersModule {}
