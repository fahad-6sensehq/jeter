import { Module } from '@nestjs/common';
import { QueueModule } from '../queue/queue.module.js';
import { EventProcessor } from './event.processor.js';
import { EventsController } from './events.controller.js';
import { EventsService } from './events.service.js';

@Module({
    imports: [QueueModule],
    controllers: [EventsController],
    providers: [EventsService, EventProcessor],
    exports: [EventsService, EventProcessor],
})
export class EventsModule {}
