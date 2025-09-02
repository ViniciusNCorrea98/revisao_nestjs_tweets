import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 🔹 ativa validação global de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove propriedades que não estão no DTO
      forbidNonWhitelisted: true, // lança erro se receber campos extras
      transform: true, // transforma JSON em instâncias de classes
    }),
  );

  await app.listen(3000);
}
bootstrap();
