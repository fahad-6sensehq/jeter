import { type CallHandler, type ExecutionContext, Injectable, Logger, type NestInterceptor } from '@nestjs/common';
import { type Request, type Response } from 'express';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { PrismaService } from '../../modules/prisma/prisma.service.js';
import { UserAgentHelper } from '../instances/userAgent.helper.js';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
    private readonly logger = new Logger(LoggerInterceptor.name);

    constructor(private readonly prismaService: PrismaService) {}

    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const httpCtx = context.switchToHttp();
        const req = httpCtx.getRequest<Request>();
        const res = httpCtx.getResponse<Response>();

        const isLoginRequest = req.method === 'POST' && req.originalUrl?.includes('/auth/login');

        return next.handle().pipe(
            map((data) => {
                if (isLoginRequest && res.statusCode >= 200 && res.statusCode < 300) {
                    this.storeSessionData(req, res, data).catch((error) => {
                        this.logger.error(`Failed to store session data: ${error.message}`, error.stack);
                    });
                }
                return data;
            }),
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

    private async storeSessionData(req: Request, res: Response, responseData: any): Promise<void> {
        try {
            const userId = responseData?.user?.id;
            const sessionId = (req as any).sessionId || responseData?.sessionId;

            if (!userId || !sessionId) {
                this.logger.warn(
                    `Missing userId or sessionId for session storage. userId: ${userId}, sessionId: ${sessionId}`,
                );
                return;
            }

            const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress;
            const userAgent = req.headers['user-agent'] || null;
            const { browser, os } = UserAgentHelper.parseUserAgent(userAgent || undefined);

            await this.prismaService.userSession.create({
                data: {
                    userId,
                    sessionId,
                    deviceIp: ip || null,
                    deviceUserAgent: userAgent,
                    deviceBrowser: browser,
                    deviceOs: os,
                },
            });
        } catch (error) {
            this.logger.error(`Error storing session data: ${error instanceof Error ? error.message : String(error)}`);
            throw error;
        }
    }
}
