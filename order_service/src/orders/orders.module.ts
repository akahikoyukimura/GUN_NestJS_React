import { Module } from '@nestjs/common';
import { KafkaModule } from '../kafka/kafka.module';
import { JsonStorageService } from '../storage/json-storage.service';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { OrdersEventsController } from './orders.events.controller';

@Module({
  imports: [KafkaModule],
  controllers: [OrdersController,OrdersEventsController],
   providers: [
    OrdersService,
    {
      provide: 'ORDER_STORAGE',
      useFactory: () =>
        new JsonStorageService('orders.json'),
    },
  ],
  exports: [OrdersService],
})
export class OrdersModule {}
