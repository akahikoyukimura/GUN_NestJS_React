import {
  Injectable,
  Inject,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';

import { ClientKafka } from '@nestjs/microservices';

import { JsonStorageService } from '../storage/json-storage.service';

import { Shipment, ShippingStatus } from './shipping.types';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ShippingService {
  constructor(
    @Inject('SHIPPING_STORAGE')
    private readonly storage: JsonStorageService<Shipment>,

    @Inject('KAFKA_CLIENT')
    private readonly kafka: ClientKafka,
  ) {}

  async createShipment(data: {
    orderId: string;
    userId: string;
    shippingAddress: any;
  }) {
    // Idempotency: one shipment per order.
    const existing = await this.findByOrderId(data.orderId);

    if (existing) {
      return existing;
    }

    const now = new Date().toISOString();

    const shipment: Shipment = {
      id: randomUUID(),

      orderId: data.orderId,

      userId: data.userId,

      trackingNumber: `TRK-${randomUUID().slice(0, 8).toUpperCase()}`,

      shippingAddress: data.shippingAddress,

      status: ShippingStatus.PENDING,

      createdAt: now,

      updatedAt: now,
    };

    await this.storage.insert(shipment);
    await firstValueFrom(
      this.kafka.emit('shipping.created', {
        eventId: randomUUID(),
        eventType: 'shipping.created',
        occurredAt: now,
        data: {
          orderId: shipment.orderId,
          shippingId: shipment.id,
          shippingStatus: shipment.status,
        },
      }),
    );

    return shipment;
  }

  async findByOrderId(orderId: string): Promise<Shipment | undefined> {
    const shipments = await this.storage.findAll();

    return shipments.find((shipment) => shipment.orderId === orderId);
  }

  async getUserShipments(userId: string) {
    const shipments = await this.storage.findAll();

    return shipments.filter((shipment) => shipment.userId === userId);
  }

  async getShipment(id: string, userId: string) {
    const shipment = await this.storage.findById(id);

    if (!shipment || shipment.userId !== userId) {
      throw new NotFoundException('Shipment not found');
    }

    return shipment;
  }

  async updateStatus(id: string, status: ShippingStatus) {
    const shipment = await this.storage.findById(id);

    if (!shipment) {
      throw new NotFoundException('Shipment not found');
    }

    const allowedTransitions: Record<ShippingStatus, ShippingStatus[]> = {
      [ShippingStatus.PENDING]: [ShippingStatus.IN_TRANSIT],

      [ShippingStatus.IN_TRANSIT]: [ShippingStatus.OUT_FOR_DELIVERY],

      [ShippingStatus.OUT_FOR_DELIVERY]: [ShippingStatus.DELIVERED],

      [ShippingStatus.DELIVERED]: [],
    };

    if (!allowedTransitions[shipment.status].includes(status)) {
      throw new ConflictException(
        `Cannot change shipping status from ${shipment.status} to ${status}`,
      );
    }

    const updated = await this.storage.update(id, {
      status,
      updatedAt: new Date().toISOString(),
    });

    await firstValueFrom(
      this.kafka.emit('shipping.status.updated', {
        eventId: randomUUID(),
        eventType: 'shipping.status.updated',
        occurredAt: new Date().toISOString(),
        data: {
          orderId: shipment.orderId,
          shippingId: shipment.id,
          status,
        },
      }),
    );

    return updated;
  }
}
