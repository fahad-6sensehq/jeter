import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { EventsService } from './events.service.js';

@Controller('events')
export class EventsController {
    constructor(private readonly eventsService: EventsService) {}

    @Post('create')
    async createEvent(@Body() body: any) {
        return this.eventsService.createEvent(body);
    }

    @Get('get-event-from-queue/:id')
    async getEventFromQueue(@Param('id') id: string) {
        return this.eventsService.getEventFromQueue(id);
    }
}
