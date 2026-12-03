import "./App.css";
import AppRoutes from "./routes/AppRoutes";
import DialogProvider from "./context/Dialog";
import RefreshProductProvider from "./context/RefreshProduct";
import FavoriteProvider from "./context/Favorite";
import CartProvider from "./context/Cart";
import LoginAuthProvider from "./context/Login";
import RegisterAuthProvider from "./context/Register";
import CategoryProvider from "./context/Category";
import CheckOutProvider from "./context/CheckOut";
function App() {
  return (
    <DialogProvider>
      <RegisterAuthProvider>
        <LoginAuthProvider>
          <RefreshProductProvider>
            <CategoryProvider>
              <CheckOutProvider>
                <CartProvider>
                  <FavoriteProvider>
                    <AppRoutes />
                  </FavoriteProvider>
                </CartProvider>
              </CheckOutProvider>
            </CategoryProvider>
          </RefreshProductProvider>
        </LoginAuthProvider>
      </RegisterAuthProvider>
    </DialogProvider>
  );
}

export default App;
