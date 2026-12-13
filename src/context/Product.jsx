// import { createContext, useState, useContext } from "react";
// import { RefreshProduct } from "./RefreshProduct";
// import responseProduct from "../services/product";

// export const Product = createContext([]);
// export default function ProductProvider({ children }) {
//   const [product, setProduct] = useState([]);
//   const { refresh } = useContext(RefreshProduct);
//   useEffect(() => {
//     async function handleProduct() {
//       try {
//         const response = await responseProduct(id);
//         setProduct(response.data.data);
//         console.log(response.data.data);
//       } catch (error) {
//         console.log(error);
//       }
//     }
//     handleProduct();
//   }, [id, refresh]);
//   return <Product.Provider value={{product}}>{children}</Product.Provider>;
// }
