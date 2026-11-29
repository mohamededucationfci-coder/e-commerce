import axios from "axios";

export async function responseCart(Token) {
  try {
    const response = await axios.get(
      `https://beauty-ecommerce-backend.vercel.app/api/cart/`,
      {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      },
    );
    return response;
  } catch (error) {
    console.log(error);
  }
}
export async function responseAddCart({ id, Token }) {
  try {
    const response = await axios.post(
      `https://beauty-ecommerce-backend.vercel.app/api/cart/`,
      { productId: id, quantity: 1 },
      {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      },
    );
    return response;
  } catch (error) {
    console.log(error);
  }
}

export async function responseDeleteCart({ id, Token }) {
  try {
    const response = await axios.delete(
      `https://beauty-ecommerce-backend.vercel.app/api/cart/${id}`,
      { headers: { Authorization: `Bearer ${Token}` } },
    );
    return response;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}
