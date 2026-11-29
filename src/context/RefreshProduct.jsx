import { createContext, useState } from "react";

export const RefreshProduct = createContext("");

export default function RefreshProductProvider({ children }) {
  const [refresh, setRefresh] = useState("");
  return (
    <RefreshProduct.Provider value={{ refresh, setRefresh }}>
      {children}
    </RefreshProduct.Provider>
  );
}
