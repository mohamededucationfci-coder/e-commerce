// Hook
import { useContext, useEffect, useState } from "react";

// Function Services
import { responseAllProducts } from "../services/product";

// Context
import { RefreshProduct } from "../context/RefreshProduct";

export default function useHome() {
  const [dataProduct, setDataProduct] = useState([]);
  const { refresh } = useContext(RefreshProduct);

  useEffect(() => {
    async function handleProduct() {
      try {
        const response = await responseAllProducts();
        setDataProduct(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    handleProduct();
  }, [refresh]);
  return { dataProduct };
}
