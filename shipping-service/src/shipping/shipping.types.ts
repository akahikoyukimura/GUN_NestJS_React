export enum ShippingStatus {
  PENDING = 'PENDING',
  IN_TRANSIT = 'IN_TRANSIT',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
}

export interface Shipment {
  id: string;
  orderId: string;
  userId: string;
  trackingNumber: string;
  shippingAddress: ShippingAddress;
  status: ShippingStatus;
  createdAt: string;
  updatedAt: string;
}