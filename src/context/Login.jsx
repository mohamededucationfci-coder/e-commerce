// Function
import responseLogin from "../services/loginService";

// Hook
import { createContext, useContext, useState } from "react";

// Context
import { GeneralDialog } from "../context/Dialog";

// Route
import { useNavigate } from "react-router-dom";

export const LoginAuth = createContext([]);

export default function LoginAuthProvider({ children }) {
  const { dataDialog, setDataDialog } = useContext(GeneralDialog);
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
        setDataDialog({
          ...dataDialog,
          open: true,
          severity: "success",
          content: "Logged in successfully",
        });
        navigate(
          response.data.data.user.role === "Seller" ? "/dashboard" : "/Home",
        );
      }
    } catch (error) {
      setDataDialog({
        ...dataDialog,
        open: true,
        severity: "error",
        content: error.response.data.message,
      });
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
