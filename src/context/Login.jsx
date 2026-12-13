// Function
import responseLogin from "../services/loginService";

// Hook
import { createContext, useState } from "react";

// Route
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const LoginAuth = createContext([]);

export default function LoginAuthProvider({ children }) {
  const [dataForm, setDataForm] = useState({ email: "", password: "" });
  const [loadingLogin, setLoadingLogin] = useState(false);
  const navigate = useNavigate();
  async function handleLogin(event) {
    event.preventDefault();
    try {
      if (loadingLogin) return;
      setLoadingLogin(true);
      const response = await responseLogin(dataForm);
      setDataForm({ ...dataForm, email: "", password: "" });
      if (response.data.status === `success`) {
        toast.success("Logged in successfully");

        navigate(
          response.data.data.user.role === "Seller" ? "/dashboard" : "/Home",
        );
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setLoadingLogin(false);
    }
  }
  return (
    <LoginAuth.Provider
      value={{ handleLogin, dataForm, setDataForm, loadingLogin }}
    >
      {children}
    </LoginAuth.Provider>
  );
}
