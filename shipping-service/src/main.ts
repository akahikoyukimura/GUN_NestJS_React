import { NestFactory } from '@nestjs/core';

import { Transport, MicroserviceOptions } from '@nestjs/microservices';

import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: 'shipping-service-consumer',
        brokers: [process.env.KAFKA_BROKER ?? 'localhost:9093'],
      },
      consumer: {
        groupId: 'shipping-service-consumer-group',
      },
    },
  });

  await app.startAllMicroservices();

  await app.listen(3003);

  console.log('Shipping Service running on port 3003');
}

bootstrap();
