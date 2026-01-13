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

        console.log(`
    ========================================
    🚀 Jeter Backend Service Configurations 🚀
    ========================================
            PORT         : ${port}
            Server Type  : ${appConfig.serverType}
    ========================================
    `);
    } catch (error) {
        console.error(`❌ Jeter Backend Service startup aborted due to ${error}`);
        process.exit(1);
    }
}

bootstrap();
