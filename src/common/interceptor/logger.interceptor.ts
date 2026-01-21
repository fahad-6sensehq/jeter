import { type CallHandler, type ExecutionContext, Injectable, type NestInterceptor } from '@nestjs/common';
import { type Request, type Response } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const httpCtx = context.switchToHttp();
        const req = httpCtx.getRequest<Request>();
        const res = httpCtx.getResponse<Response>();

        if(req.method === 'GET') {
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

                // this.logger.log(logPayload);
            }),
        );
    }
}
