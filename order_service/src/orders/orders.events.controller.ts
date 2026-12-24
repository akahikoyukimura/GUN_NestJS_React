import { Controller } from '@nestjs/common';

import { EventPattern, Payload } from '@nestjs/microservices';

import { OrdersService } from './orders.service';

@Controller()
export class OrdersEventsController {
  constructor(private readonly ordersService: OrdersService) {}

  @EventPattern('shipping.created')
  handleShippingCreated(@Payload() event: any) {
    return this.ordersService.onShippingCreated(event.data);
  }

  @EventPattern('shipping.status.updated')
  handleShippingStatusUpdated(@Payload() event: any) {
    return this.ordersService.onShippingStatusUpdated(event.data);
  }
}
