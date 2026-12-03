import { createContext, useState } from "react";
import responseCheckOut from "../services/checkout";
import { useNavigate } from "react-router-dom";

export const CheckOut = createContext([]);
export default function CheckOutProvider({ children }) {
  const navigate = useNavigate();
  const [orderSummary, setOrderSummary] = useState([]);
  async function handleOrderSummary(dataOrders) {
    const items = Array.isArray(dataOrders)
      ? dataOrders.map((item) => ({
          productId: item.product._id,
          quantity: item.quantity,
        }))
      : Object.entries(dataOrders).map(([id, value]) => ({
          productId: id,
          quantity: value,
        }));

    try {
      const response = await responseCheckOut(items);
      setOrderSummary(response.data);
      navigate(`/home/checkout/${response.data.data.id}`);
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <CheckOut value={{ handleOrderSummary, orderSummary }}>{children}</CheckOut>
  );
}
