import axios from "axios";

export async function responseFavorite(Token) {
  try {
    const response = await axios.get(
      `https://beauty-ecommerce-backend.vercel.app/api/favorites/`,
      { headers: { Authorization: `Bearer ${Token}` } },
    );
    return response;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}
export async function responseAddFavorite({ id, Token }) {
  try {
    const response = await axios.post(
      `https://beauty-ecommerce-backend.vercel.app/api/favorites/${id}`,
      {},
      { headers: { Authorization: `Bearer ${Token}` } },
    );
    return response;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}

export async function responseDeleteFavorite({ id, Token }) {
  try {
    const response = await axios.delete(
      `https://beauty-ecommerce-backend.vercel.app/api/favorites/${id}`,
      { headers: { Authorization: `Bearer ${Token}` } },
    );
    return response;
  } catch (error) {
    console.log(error.response?.data || error.message);
    throw error;
  }
}
