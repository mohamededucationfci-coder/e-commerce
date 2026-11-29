import axios from "axios";

export default async function responseCategories() {
  try {
    const response = await axios.get(
      "https://beauty-ecommerce-backend.vercel.app/api/categories/",
    );
    return response;
  } catch (error) {
    console.log(error);
  }
}
