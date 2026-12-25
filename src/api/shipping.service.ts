const API_URL = "http://localhost:3003";

export const shippingService = {
  async getShipment(id: string, token: string) {
    const response = await fetch(`${API_URL}/shipping/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error("Could not retrieve shipment");
    }

    return response.json();
  },
};
