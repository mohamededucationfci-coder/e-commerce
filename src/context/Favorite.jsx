// Context
import { RefreshProduct } from "./RefreshProduct";

// Function
import {
  responseAddFavorite,
  responseDeleteFavorite,
  responseFavorite,
} from "../services/favoriteService";

// Hook
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
export const Favorite = createContext([]);

export default function FavoriteProvider({ children }) {
  const [favoriteLoading, setFavoriteLoading] = useState([]);
  const [favoriteProduct, setFavoriteProduct] = useState([]);
  const { refresh, setRefresh } = useContext(RefreshProduct);
  useEffect(() => {
    async function handleFavorite() {
      const Token = window.localStorage.getItem("Token");
      try {
        const response = await responseFavorite(Token);
        setFavoriteProduct(response.data.data.products);
      } catch (error) {
        console.log(error);
      }
    }
    handleFavorite();
  }, [refresh]);
  async function handleAddFavorite(id) {
    if (favoriteLoading.includes(id)) return;
    const Token = window.localStorage.getItem("Token");
    setFavoriteLoading([id]);
    try {
      const response = await responseAddFavorite({ id, Token });
      setRefresh(response.data.data.favorite.products.length);
      toast.success("Product Added successfully");
    } catch (error) {
      console.log(error);
    } finally {
      setFavoriteLoading([]);
    }
  }
  async function handleDeleteFavorite(id) {
    if (favoriteLoading.includes(id)) return;
    const Token = window.localStorage.getItem("Token");

    setFavoriteLoading([id]);
    try {
      const response = await responseDeleteFavorite({ id, Token });
      setRefresh(response.data.data.favorite.products.length);
      toast.success("Product deleted successfully");
    } catch (error) {
      console.log(error);
    } finally {
      setFavoriteLoading([]);
    }
  }
  return (
    <Favorite.Provider
      value={{
        favoriteProduct,
        handleAddFavorite,
        handleDeleteFavorite,
        favoriteLoading,
      }}
    >
      {children}
    </Favorite.Provider>
  );
}
