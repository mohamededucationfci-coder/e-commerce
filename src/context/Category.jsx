// Hook
import { createContext, useState, useEffect } from "react";

// Function Services
import responseCategories from "../services/categoriesService";

export const Category = createContext([]);

export default function CategoryProvider({ children }) {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    async function handleNavBar() {
      try {
        const response = await responseCategories();
        setCategories(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    handleNavBar();
  }, []);

  return <Category value={{ categories }}>{children}</Category>;
}
