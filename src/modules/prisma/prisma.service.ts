import type { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Injectable, Logger } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from '../../../generated/prisma/client.js';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(PrismaService.name);
    //   private readonly SLOW_QUERY_THRESHOLD = parseInt(process.env.SLOW_QUERY_THRESHOLD ?? '100');

    constructor() {
        const connectionString = process.env.DATABASE_URL;

        // if (!connectionString) {
        //     throw new Error('DATABASE_URL environment variable is not set. Please check your .env file.');
        // }

        // // Validate that the connection string has a password
        // try {
        //     const url = new URL(connectionString);
        //     if (!url.password && url.username) {
        //         console.warn('DATABASE_URL appears to be missing a password. This may cause authentication errors.');
        //     }
        // } catch (error) {
        //     console.warn('Could not parse DATABASE_URL for validation');
        // }

        const adapter = new PrismaPg({
            connectionString,
        });

        super({
            adapter,
            log: [
                { emit: 'event', level: 'query' },
                { emit: 'event', level: 'error' },
                { emit: 'event', level: 'warn' },
            ],
        });

        // Enable query logging for slow query detection
        // (this as any).$on('query', (e: any) => {
        //   if (e.duration > this.SLOW_QUERY_THRESHOLD) {
        //     this.logger.warn(`Slow query detected: ${e.duration}ms`, {
        //       query: e.query,
        //       params: e.params,
        //       duration: e.duration,
        //     });
        //   }
        // });
    }

    async onModuleDestroy() {
        this.logger.log('Disconnecting from database...');
        await this.$disconnect();
        this.logger.log('Disconnected from database');
    }

    async onModuleInit() {
        this.logger.log('Connecting to database...');
        await this.$connect();
        this.logger.log('Connected to database');
    }
}
