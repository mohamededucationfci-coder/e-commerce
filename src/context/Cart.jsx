// Context
import { RefreshProduct } from "./RefreshProduct";

// Function
import {
  responseCart,
  responseAddCart,
  responseDeleteCart,
} from "../services/cartService";

// Hook
import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
export const Cart = createContext(0);

export default function CartProvider({ children }) {
  const [cartLoading, setCartLoading] = useState([]);
  const { refresh, setRefresh } = useContext(RefreshProduct);
  const [cartProduct, setCartProduct] = useState([]);

  useEffect(() => {
    async function handleCard() {
      const Token = window.localStorage.getItem("Token");
      try {
        const response = await responseCart(Token);
        setCartProduct(response.data.data.cart.items);
        setCartProduct(response.data.data.cart.items);
      } catch (error) {
        console.log(error);
      }
    }
    handleCard();
  }, [refresh]);

  async function handleAddCard(id) {
    if (cartLoading.includes(id)) return;
    const Token = window.localStorage.getItem("Token");
    setCartLoading([id]);
    try {
      const response = await responseAddCart({ id, Token });
      setRefresh(response.data.data.cart.items.length);
      toast.success("Product added successfully");
    } catch (error) {
      console.log(error);
    } finally {
      setCartLoading([]);
    }
  }
  async function handleDeleteCard(id) {
    if (cartLoading.includes(id)) return;
    const Token = window.localStorage.getItem("Token");

    setCartLoading([id]);
    try {
      const response = await responseDeleteCart({ id, Token });
      setRefresh(response.data.data.cart.items.length);
      toast.success("Product deleted successfully");
    } catch (error) {
      console.log(error);
    } finally {
      setCartLoading([]);
    }
  }
  return (
    <Cart.Provider
      value={{
        cartProduct,
        handleAddCard,
        handleDeleteCard,
        cartLoading,
      }}
    >
      {children}
    </Cart.Provider>
  );
}
