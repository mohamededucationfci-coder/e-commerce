import axios from "axios";
export async function responseAddOrder({
  id,
  contact,
  shippingAddress,
  deliveryMethod,
}) {
  const Token = localStorage.getItem("Token");
  try {
    const response = await axios.post(
      `https://beauty-ecommerce-backend.vercel.app/api/orders/${id}/shipping`,
      {
        contact: contact,
        shippingAddress: shippingAddress,
        deliveryMethod: deliveryMethod,
      },
      {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      },
    );

    return response;
  } catch (error) {
    console.log("Full Error:", error.response?.data);
    console.log("Validation Errors:", error.response?.data?.errors);
    throw error;
  }
}
export async function responseGetOrders() {
  const Token = localStorage.getItem("Token");
  try {
    const response = await axios.get(
      `https://beauty-ecommerce-backend.vercel.app/api/orders/my-orders`,

      {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      },
    );

    return response;
  } catch (error) {
    console.log("Full Error:", error.response?.data);
    console.log("Validation Errors:", error.response?.data?.errors);
    throw error;
  }
}
