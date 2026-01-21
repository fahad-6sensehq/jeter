import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, Logger, NotFoundException } from '@nestjs/common';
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
        await this.eventsQueue.add('create-event', {
            name: body.name,
            data: "test",
        });

        return {
            message: 'Event created successfully',
            data: body,
        };
    }

    async getEventFromQueue(id: string) {
        const job = await this.eventsQueue.getJob(id);

        if (!job) {
            throw new NotFoundException('Event not found in queue');
        }

        await this.eventsQueue.remove(job.id!);
        return {
            message: 'Event removed from queue',
            data: job.data,
        };

    }
}
