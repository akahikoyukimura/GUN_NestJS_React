import { Controller } from '@nestjs/common';

import { EventPattern, Payload } from '@nestjs/microservices';

import { ShippingService } from './shipping.service';

@Controller()
export class ShippingEventsController {
  constructor(private readonly shippingService: ShippingService) {}

  @EventPattern('order.created')
  async handleOrderCreated(@Payload() event: any) {
    await this.shippingService.createShipment(event.data);
  }
}
