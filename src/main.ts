import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, Logger } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['error', 'warn', 'log', 'debug'],
  });

  const configService = app.get(ConfigService);
  const nodeEnv =
    configService.get<'development' | 'production'>('NODE_ENV') ??
    'development';
  const port = parseInt(configService.get<string>('PORT') ?? '5000', 10);
  const apiPath = configService.get<string>('API_PATH') ?? 'api/v1';

  // Global prefix
  app.setGlobalPrefix(apiPath);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('School Management API')
    .setDescription('CRUD API for students')
    .setVersion('1.0')
    .addTag('Students')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${apiPath}/docs`, app, document);

  Logger.log(`Swagger: http://localhost:${port}/${apiPath}/docs`, 'Bootstrap');

  await app.listen(port);
  Logger.log(
    `🚀 Application running on http://localhost:${port}/${apiPath}`,
    'Bootstrap',
  );
  Logger.log(`Environment: ${nodeEnv}`, 'Bootstrap');
}

bootstrap().catch((err) => {
  Logger.error('Failed to start application', err);
  process.exit(1);
});
