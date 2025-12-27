import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 1️⃣ Enable Global Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,          // removes extra fields
      forbidNonWhitelisted: true, // throws error for extra fields
      transform: true,          // auto-transform DTOs
    }),
  );

  // 2️⃣ Setup Swagger
  const config = new DocumentBuilder()
    .setTitle('Resume Generator API')
    .setDescription('APIs for authentication and resume management')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, document);

  // 3️⃣ Start Server
  const PORT = process.env.PORT || 3000;
  await app.listen(PORT);

  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📄 Swagger docs at http://localhost:${PORT}/api`);
}

bootstrap();
