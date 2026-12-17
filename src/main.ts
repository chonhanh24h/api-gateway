import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { AppLogger } from './common/logger/app.logger';

async function bootstrap() {
  const logger = new AppLogger('api-gateway');
  const app = await NestFactory.create(AppModule, { logger });
  const configService = app.get(ConfigService);

  app.use(cookieParser());

  const corsOriginsRaw =
    configService.get<string>('CORS_ORIGINS') ||
    'http://localhost:3004,http://localhost:3001,http://localhost:3000';
  const corsOrigins = corsOriginsRaw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({
    origin: corsOrigins,
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('API Gateway')
    .setDescription('The API Gateway endpoints documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = configService.get<number>('PORT') || 3000;
  await app.listen(port);
  logger.log(
    `API Gateway is running on: http://localhost:${port}`,
    'Bootstrap',
  );
  logger.log(
    `Swagger UI is available on: http://localhost:${port}/api/docs`,
    'Bootstrap',
  );
}
void bootstrap();
