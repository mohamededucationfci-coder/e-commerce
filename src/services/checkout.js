import axios from "axios";

export default async function responseCheckOut(items) {
  const Token = localStorage.getItem("Token");

  try {
    const response = await axios.post(
      `https://beauty-ecommerce-backend.vercel.app/api/orders`,
      { items },
      {
        headers: {
          Authorization: `Bearer ${Token}`,
        },
      },
    );

    return response;
  } catch (error) {
    console.log(error.response?.data);
  }
}
