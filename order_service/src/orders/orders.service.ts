import {
  Injectable,
  Inject,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { ClientKafka } from '@nestjs/microservices';
import { JsonStorageService } from '../storage/json-storage.service';
import { Order, OrderStatus, PaymentStatus } from './orders.types';
import { CreateOrderDto } from './dto/create-order.dto';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class OrdersService {
  private readonly shippingPrice = Number(process.env.SHIPPING_PRICE ?? 20);

  constructor(
    @Inject('ORDER_STORAGE')
    private readonly storage: JsonStorageService<Order>,

    @Inject('KAFKA_CLIENT')
    private readonly kafka: ClientKafka,
  ) {}

  async createOrder(userId: string, dto: CreateOrderDto) {
    if (dto.paymentMethod !== 'CASH_ON_DELIVERY') {
      throw new BadRequestException('Unsupported payment method');
    }

    const now = new Date().toISOString();
    const items = dto.items;
    const subtotal = items.reduce(
      (total, item) => total + item.unitPrice * item.quantity,
      0,
    );

    const order: Order = {
      id: randomUUID(),
      userId,
      items,
      subtotal,
      shippingPrice: this.shippingPrice,
      totalPrice: subtotal + this.shippingPrice,
      shippingAddress: dto.shippingAddress,
      paymentMethod: dto.paymentMethod,
      paymentStatus: PaymentStatus.PENDING,
      status: OrderStatus.PENDING,
      shippingId: null,
      shippingStatus: 'PENDING',
      createdAt: now,
      updatedAt: now,
    };

    // Save before publishing the event.
    await this.storage.insert(order);

    // Notify Shipping Service.
    await firstValueFrom(
      this.kafka.emit('order.created', {
        eventId: randomUUID(),
        eventType: 'order.created',
        occurredAt: now,
        data: {
          orderId: order.id,
          userId: order.userId,
          shippingAddress: order.shippingAddress,
        },
      }),
    );

    return order;
  }

  async getUserOrders(userId: string) {
    const orders = await this.storage.findAll();

    return orders
      .filter((order) => order.userId === userId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  }

  async getOrderById(orderId: string, userId: string) {
    const order = await this.storage.findById(orderId);

    if (!order || order.userId !== userId) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async updateShippingInfo(data: {
    orderId: string;
    shippingId: string;
    shippingStatus: string;
  }) {
    const order = await this.storage.findById(data.orderId);

    if (!order) return;

    await this.storage.update(data.orderId, {
      shippingId: data.shippingId,
      shippingStatus: data.shippingStatus,
      updatedAt: new Date().toISOString(),
    });
  }

  async updateShippingStatus(data: { orderId: string; status: string }) {
    const order = await this.storage.findById(data.orderId);

    if (!order) return;

    let orderStatus = order.status;

    if (data.status === 'IN_TRANSIT') {
      orderStatus = OrderStatus.SHIPPED;
    }

    if (data.status === 'DELIVERED') {
      orderStatus = OrderStatus.DELIVERED;
    }

    await this.storage.update(data.orderId, {
      shippingStatus: data.status,
      status: orderStatus,
      updatedAt: new Date().toISOString(),
    });
  }

  async onShippingCreated(data: any) {
    await this.updateShippingInfo(data);
  }

  async onShippingStatusUpdated(data: any) {
    await this.updateShippingStatus(data);
  }
}
