import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";
import { orderService } from "../api/order.service.ts";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const data = await orderService.getMyOrders(token);

        setOrders(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) return <p>Loading orders...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>My Orders</h1>

      {orders.length === 0 && <p>You haven't placed any orders yet.</p>}

      {orders.map((order) => (
        <div key={order.id} className="order-card">
          <h3>Order #{order.id.slice(0, 8)}</h3>

          <p>Date: {new Date(order.createdAt).toLocaleDateString()}</p>

          <p>Total: {order.totalPrice}</p>

          <p>Status: {order.status}</p>

          <button onClick={() => navigate(`/orders/${order.id}`)}>
            View details
          </button>
        </div>
      ))}
    </div>
  );
}

export default MyOrders;
