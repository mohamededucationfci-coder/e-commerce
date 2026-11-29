import axios from "axios";
export default async function responseCategory({ id, Token }) {
  try {
    const response = await axios.get(
      `https://beauty-ecommerce-backend.vercel.app/api/categories/${id}`,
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
