import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../modules/prisma/prisma.service.js';

@Injectable()
export class EventsService {
    logger = new Logger(EventsService.name);

    constructor(private readonly prisma: PrismaService) {}

    async createEvent() {
        this.logger.log('Creating event...');

        return;
    }
}
