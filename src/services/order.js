import axios from "axios";
export default async function responseOrder({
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
