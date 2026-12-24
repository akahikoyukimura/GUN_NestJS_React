import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
    }),
  );

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: 'order-service-consumer',
        brokers: [
          process.env.KAFKA_BROKER ?? 'localhost:9092',
        ],
      },
      consumer: {
        groupId: 'order-service-consumer-group',
      },
    },
  });

  await app.startAllMicroservices();

  await app.listen(process.env.PORT ?? 3001);
  console.log('Order Service running on port 3001');
}
bootstrap();
