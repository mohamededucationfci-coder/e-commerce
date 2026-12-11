import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import RefreshProductProvider from "./context/RefreshProduct";
import FavoriteProvider from "./context/Favorite";
import CartProvider from "./context/Cart";
import LoginAuthProvider from "./context/Login";
import RegisterAuthProvider from "./context/Register";
import CategoryProvider from "./context/Category";
import CheckOutProvider from "./context/CheckOut";
import { Toaster } from "react-hot-toast";
function App() {
  return (
    <RegisterAuthProvider>
      <LoginAuthProvider>
        <RefreshProductProvider>
          <CategoryProvider>
            <CheckOutProvider>
              <CartProvider>
                <FavoriteProvider>
                  <AppRoutes />
                  <Toaster position="top-center" />
                </FavoriteProvider>
              </CartProvider>
            </CheckOutProvider>
          </CategoryProvider>
        </RefreshProductProvider>
      </LoginAuthProvider>
    </RegisterAuthProvider>
  );
}

export default App;
