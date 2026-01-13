import { type CallHandler, type ExecutionContext, Injectable, Logger, type NestInterceptor } from '@nestjs/common';
import { type Request, type Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { appConfig } from '../app.config.js';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const httpCtx = context.switchToHttp();
        const req = httpCtx.getRequest<Request>();
        const res = httpCtx.getResponse<Response>();
        const logger = new Logger(LoggerInterceptor.name);

        if (req.originalUrl.includes('/health') || appConfig.serverType === 'beta') {
            return next.handle();
        }

        return next.handle().pipe(
            tap(() => {
                const userId = (req as any).user?.id || 'anonymous';
                const ip =
                    (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress;

                const logPayload = {
                    method: req.method,
                    route: req.originalUrl || req.url,
                    statusCode: res.statusCode,
                    userId,
                    ip,
                    userAgent: req.headers['user-agent'],
                };

                logger.log(logPayload);
            }),
        );
    }
}
