import { Module } from '@nestjs/common';
import { JsonStorageService } from '../storage/json-storage.service';
import { ShippingController } from './shipping.controller';
import { ShippingEventsController } from './shipping.events.controller';
import { ShippingService } from './shipping.service';

@Module({
  imports: [],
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
