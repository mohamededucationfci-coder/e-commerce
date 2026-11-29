import axios from "axios";
export default async function responseLogin(dataForm) {
  try {
    const response = await axios.post(
      "https://beauty-ecommerce-backend.vercel.app/api/auth/login",
      dataForm,
    );
    window.localStorage.setItem("Token", response.data.data.token);
    window.localStorage.setItem("Role",  response.data.data.user.role);
    return response;
  } catch (error) {
    console.log("Full Error:", error.response?.data);
    console.log("Validation Errors:", error.response?.data?.errors);
    throw error;
  }
}
