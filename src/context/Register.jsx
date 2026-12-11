// Function Service
import responseRegister from "../services/registerService";

// Function Utils
import validationRegister from "../utils/validationRegister";

// Hook
import { createContext, useState } from "react";

// Route
import { useNavigate } from "react-router-dom";

// Toast
import toast from "react-hot-toast";

export const RegisterAuth = createContext([]);

export default function RegisterAuthProvider({ children }) {
  const [loadingRegister, setLoadingRegister] = useState(false);

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const [dataForm, setDataForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  async function handleRegister(event) {
    event.preventDefault();
    const handleErrors = validationRegister(dataForm);
    setErrors(handleErrors);
    const checkErrors = Object.values(handleErrors).some((error) => {
      return error !== ``;
    });
    if (checkErrors) return;
    try {
      if (loadingRegister) return;
      setLoadingRegister(true);
      const response = await responseRegister({
        name: dataForm.name,
        phone: dataForm.phone,
        email: dataForm.email,
        password: dataForm.password,
      });
      setDataForm({
        ...dataForm,
        name: "",
        email: "",
        password: "",
        phone: "",
        confirmPassword: "",
      });
      if (response.data.status === `success`) {
        navigate(
          response.data.data.user.role === "Seller" ? "/dashboard" : "/Home",
        );
        toast.success("The account has been created successfully.");
      }
    } catch (error) {
      toast.error(error.response.data.message);
    } finally {
      setLoadingRegister(false);
    }
  }
  return (
    <RegisterAuth.Provider
      value={{ handleRegister, dataForm, setDataForm, loadingRegister, errors }}
    >
      {children}
    </RegisterAuth.Provider>
  );
}
