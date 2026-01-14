import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import 'dotenv/config';
import { AppModule } from './app.module.js';
import { appConfig } from './common/app.config.js';
import { LoggerInterceptor } from './common/interceptor/logger.interceptor.js';

async function bootstrap() {
    try {
        const app = await NestFactory.create(AppModule, {
            cors: true,
            logger: ['log', 'error', 'warn'],
        });

        app.enableCors();
        app.useGlobalPipes(new ValidationPipe());
        app.useGlobalInterceptors(new LoggerInterceptor());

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
        if (!appConfig.serverType) {
            warnings.push('⚠️  WARNING: SERVER_TYPE is not set');
        }

        console.log(`
    ============================
    🚀 Service Configurations 🚀
    ============================
        PORT         : ${port}
        SERVER TYPE  : ${appConfig.serverType}
    ============================
            ${warnings.length > 0 ? warnings.map((warning) => `\n    ${warning}`).join('') : ''}
    `);
    } catch (error) {
        console.error(`❌ Service startup aborted due to ${error}`);
        process.exit(1);
    }
}

bootstrap();
