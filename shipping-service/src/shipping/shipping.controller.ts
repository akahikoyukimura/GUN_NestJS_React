import {
  Controller,
  Get,
  Patch,
  Param,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';

//import { AuthGuard } from '@nestjs/passport';

import { ShippingService } from './shipping.service';

import { ShippingStatus } from './shipping.types';

@Controller('shipping')
// @UseGuards(AuthGuard('jwt'))
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get('my-shipments')
  getMyShipments(@Req() req) {
    return this.shippingService.getUserShipments(req.user.id);
  }

  @Get(':id')
  getShipment(@Param('id') id: string, @Req() req) {
    return this.shippingService.getShipment(id, req.user.id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: ShippingStatus,
  ) {
    return this.shippingService.updateStatus(id, status);
  }
}
