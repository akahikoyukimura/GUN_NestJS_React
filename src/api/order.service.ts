const API_URL = "http://localhost:3002";

export const orderService = {
  async createOrder(data: any, token: string) {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();

      throw new Error(error.message || "Could not create order");
    }

    return response.json();
  },

  async getMyOrders(token: string) {
    const response = await fetch(`${API_URL}/orders/my-orders`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Could not retrieve orders");
    }

    return response.json();
  },

  async getOrder(id: string, token: string) {
    const response = await fetch(`${API_URL}/orders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Order not found");
    }

    return response.json();
  },
};
