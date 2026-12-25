import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { orderService } from "../api/order.service.ts";
import { shippingService } from "../api/shipping.service.ts";

function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);

  const [shipment, setShipment] = useState(null);

  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    let active = true;

    const loadOrder = async () => {
      try {
        const orderData = await orderService.getOrder(id, token);

        if (!active) return;

        setOrder(orderData);

        if (orderData.shippingId) {
          const shippingData = await shippingService.getShipment(
            orderData.shippingId,
            token,
          );

          if (active) setShipment(shippingData);
        }
      } catch (error) {
        console.error(error);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadOrder();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <p>Loading...</p>;

  if (!order) return <p>Order not found.</p>;

  const steps = ["PENDING", "CONFIRMED", "PROCESSING", "SHIPPED", "DELIVERED"];

  const currentStep = steps.indexOf(order.status);

  return (
    <div>
      <h1>Order Details</h1>

      <p>Order #{order.id}</p>

      <h2>Products</h2>

      {order.items.map((item) => (
        <div key={item.productId}>
          {item.productName} x {item.quantity}
          {" - "}
          {item.unitPrice}
        </div>
      ))}

      <h2>Payment</h2>

      <p>{order.paymentMethod}</p>

      <p>Payment status: {order.paymentStatus}</p>

      <h2>Delivery address</h2>

      <p>{order.shippingAddress.fullName}</p>

      <p>{order.shippingAddress.street}</p>

      <p>{order.shippingAddress.city}</p>

      <h2>Order progress</h2>

      <div className="order-timeline">
        {steps.map((step, index) => (
          <div
            key={step}
            className={index <= currentStep ? "completed" : "pending"}
          >
            {step}
          </div>
        ))}
      </div>

      <h2>Shipping information</h2>

      {shipment ? (
        <>
          <p>Tracking: {shipment.trackingNumber}</p>
          <p>Shipping status: {shipment.status}</p>
        </>
      ) : (
        <p>Shipment is being prepared...</p>
      )}
    </div>
  );
}

export default OrderDetails;
