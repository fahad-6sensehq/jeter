import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import 'dotenv/config';
import { AppModule } from './app.module.js';
import { appConfig } from './common/config/app.config.js';

async function bootstrap() {
    try {
        const app = await NestFactory.create<NestExpressApplication>(AppModule, {
            cors: true,
            logger: ['log', 'error', 'warn'],
            bodyParser: true,
            rawBody: false,
        });

        app.enableCors();
        app.useGlobalPipes(new ValidationPipe());

        // Security: Trust proxy for accurate IP detection
        app.set('trust proxy', true);

        // Security: Hide X-Powered-By header
        app.getHttpAdapter().getInstance().disable('x-powered-by');

        // Security: Rate limiting headers
        app.use((req, res, next) => {
            res.setHeader('X-Content-Type-Options', 'nosniff');
            res.setHeader('X-Frame-Options', 'DENY');
            res.setHeader('X-XSS-Protection', '1; mode=block');
            next();
        });

        const config = new DocumentBuilder()
            .setTitle('Jeter Backend')
            .setDescription('Jeter Backend API description')
            .setVersion('1.0')
            .build();

        const document = SwaggerModule.createDocument(app, config);
        SwaggerModule.setup('api', app, document);

        const port = appConfig.port;
        await app.listen(port);

        const warnings: string[] = [];
        if (!appConfig.namespace) {
            warnings.push('⚠️  WARNING: NAMESPACE is not set');
        }
        if (!appConfig.server) {
            warnings.push('⚠️  WARNING: SERVER is not set');
        }

        console.log(`
    ============================
    🚀 Service Configurations 🚀
    ============================
        PORT         : ${port}
        SERVER       : ${appConfig.server}
    ============================
            ${warnings.length > 0 ? warnings.map((warning) => `\n    ${warning}`).join('') : ''}
    `);
    } catch (error) {
        console.error(`❌ Service startup aborted due to ${error}`);
        process.exit(1);
    }
}

bootstrap();
