import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { EVENT_QUEUE } from '../queue/queue.provider.js';

@Processor(EVENT_QUEUE)
export class EventProcessor extends WorkerHost {
    logger = new Logger(EventProcessor.name);

    async process(job: Job) {
        switch (job.name) {
            case 'create-event':
                this.logger.log(`Creating event ${job.data.name}`);
                this.createEventJob(job);
                return;
            default:
                this.logger.warn(`Unknown job type: ${job.name}`);
        }
    }

    private async createEventJob(job: Job) {
        this.logger.log(`Creating event ${job.data.name}`);
        return;
    }
}
