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
                  <Toaster
                    position="top-center"
                    toastOptions={{
                      duration: 3000,
                      style: {
                        background: "#fff",
                        color: "#2b2b2b",
                        padding: "12px 18px",
                        borderRadius: "16px",
                        border: "1px solid #FFD3E3",
                        boxShadow: "0 8px 24px rgba(255, 64, 133, 0.15)",
                        fontSize: "14px",
                        fontWeight: 500,
                      },
                      success: {
                        iconTheme: { primary: "#FF4085", secondary: "#fff" },
                      },
                      error: {
                        iconTheme: { primary: "#E53935", secondary: "#fff" },
                        style: { border: "1px solid #FFCDD2" },
                      },
                    }}
                  />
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
