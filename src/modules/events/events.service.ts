import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger } from '@nestjs/common';
import { Queue } from 'bullmq';
import { PrismaService } from '../../modules/prisma/prisma.service.js';
import { EVENT_QUEUE } from '../queue/queue.provider.js';

@Injectable()
export class EventsService {
    logger = new Logger(EventsService.name);

    constructor(
        private readonly prisma: PrismaService,
        @InjectQueue(EVENT_QUEUE) private readonly eventsQueue: Queue,
    ) {}

    async createEvent(body: any) {
        this.logger.log('Creating event...');

        await this.eventsQueue.add('create-event', {
            name: body.name,
        });

        return {
            message: 'Event created successfully',
            data: body,
        };
    }
}
