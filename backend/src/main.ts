import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Enable CORS
  app.useGlobalPipes(new ValidationPipe()); // Enable validation pipes
  app.setGlobalPrefix('api/v1'); // Set API version prefix
  await app.listen(3000);
}
bootstrap();