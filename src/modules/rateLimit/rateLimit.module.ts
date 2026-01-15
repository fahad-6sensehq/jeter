import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
    imports: [
        ThrottlerModule.forRoot({
            throttlers: [
                {
                    ttl: 60000, // Time window in milliseconds (60 seconds)
                    limit: 10, // Default fallback (will be overridden in guard)
                },
            ],
            // Default in-memory storage is used
            // For production with multiple instances, consider using Redis storage
        }),
    ],
    providers: [],
    exports: [ThrottlerModule],
})
export class RateLimitModule {}
