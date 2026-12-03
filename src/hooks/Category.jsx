// Context
import { RefreshProduct } from "../context/RefreshProduct";

// Function
import responseCategory from "../services/categoryService";

// Hook
import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";

export default function useCategory() {
  const { refresh } = useContext(RefreshProduct);
  const [productCategory, setProductCategory] = useState([]);
  const [dataBanner, setDataBanner] = useState();
  const [dataSubCategory, setDataSubCategory] = useState();

  const { id } = useParams();
  useEffect(() => {
    const Token = localStorage.getItem("Token");
    async function handleCategory() {
      try {
        const response = await responseCategory({ id, Token });
        setProductCategory(response.data.data);
        setDataBanner(response.data.data.banner);
        setDataSubCategory(response.data.data.images);
      } catch (error) {
        console.log(error);
      }
    }
    handleCategory();
  }, [id, refresh]);
  return { productCategory, dataBanner, dataSubCategory };
}
