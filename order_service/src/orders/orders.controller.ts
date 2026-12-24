import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

//import { AuthGuard } from '@nestjs/passport';

import { OrdersService } from './orders.service';

import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
//@UseGuards(AuthGuard('jwt'))
export class OrdersController {

  constructor(
    private readonly ordersService: OrdersService,
  ) {}

  @Post()
  createOrder(
    @Req() req,
    @Body() dto: CreateOrderDto,
  ) {
    return this.ordersService.createOrder(
      req.user.id,
      dto,
    );
  }

  @Get('my-orders')
  getMyOrders(@Req() req) {
    return this.ordersService.getUserOrders(
      req.user.id,
    );
  }

  @Get(':id')
  getOrder(
    @Param('id') id: string,
    @Req() req,
  ) {
    return this.ordersService.getOrderById(
      id,
      req.user.id,
    );
  }
}