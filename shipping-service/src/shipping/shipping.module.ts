import { Module } from '@nestjs/common';
import { JsonStorageService } from '../storage/json-storage.service';
import { ShippingController } from './shipping.controller';
import { ShippingEventsController } from './shipping.events.controller';
import { ShippingService } from './shipping.service';
import { KafkaModule } from '../kafka/kafka.module';

@Module({
  imports: [KafkaModule],
  controllers: [ShippingController, ShippingEventsController],
  providers: [
    ShippingService,
    {
      provide: 'SHIPPING_STORAGE',
      useFactory: () => new JsonStorageService('shipments.json'),
    },
  ],
  exports: [ShippingService],
})
export class ShippingModule {}
