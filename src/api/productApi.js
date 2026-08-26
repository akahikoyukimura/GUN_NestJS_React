import { handleApiError } from "../utils/apiError";
import api from "./axios";

// login
export const getProductsApi = async () => {
  try {
    //console.log("req login api", data);
    const response = await api.get("/products");
    //console.log("res login api", response);
    return response.data;
  } catch (error) {
    throw handleApiError(error);
  }
};
