import axios from "axios";

export async function responseProduct(id) {
  const Token = localStorage.getItem("Token");
  try {
    const response = await axios.get(
      `https://beauty-ecommerce-backend.vercel.app/api/products/${id}`,
      {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      },
    );
    return response;
  } catch (error) {
    console.log(error.response?.data);
    console.log(error.config?.url);
  }
}
export async function responseAllProducts() {
  const Token = localStorage.getItem("Token");

  try {
    const response = await axios.get(
      `https://beauty-ecommerce-backend.vercel.app/api/products/`,
      {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      },
    );
    return response;
  } catch (error) {
    console.log(error.response?.data);
    console.log(error.config?.url);
  }
}
