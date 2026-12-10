// Hook
import { useEffect, useState } from "react";

// Function Services
import { responseGetOrders } from "../services/order";

export default function useOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    async function getOrders() {
      try {
        const response = await responseGetOrders();
        setOrders(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    getOrders();
  }, []);
  return orders;
}
