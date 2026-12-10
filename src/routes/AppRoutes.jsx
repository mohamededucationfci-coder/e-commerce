// Component
import Register from "../pages/Register";
import Login from "../pages/Login";
import Home from "../pages/Home";
import LayoutUser from "../layouts/LayoutUser";
import ProtectedRouteUser from "./ProtectedRouteUser.jsx";
import ProtectRouteAdmin from "./ProtectRouteAdmin.jsx";
import Category from "../pages/Category.jsx";
import Carts from "../pages/Carts.jsx";
import Favorites from "../pages/Favorites.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import ProductsDetails from "../pages/ProductDetails.jsx";
import Landing from "../pages/Landing.jsx";
import NotFound from "../pages/NotFound.jsx";

// Route
import { Routes, Route, Navigate } from "react-router-dom";
import CheckOuts from "../pages/CheckOut.jsx";
import OrderPlaced from "../pages/OrderPlaced.jsx";
import Orders from "../pages/Orders.jsx";
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<LayoutUser />}>
        <Route
          path="/home"
          element={
            <ProtectedRouteUser>
              <Home />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="/home/:id"
          element={
            <ProtectedRouteUser>
              <Category />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="/:id"
          element={
            <ProtectedRouteUser>
              <Category />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="home/checkout/:id"
          element={
            <ProtectedRouteUser>
              <CheckOuts />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="home/checkout/:id/orderplaced"
          element={
            <ProtectedRouteUser>
              <OrderPlaced />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="home/cart"
          element={
            <ProtectedRouteUser>
              <Carts />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="home/favorite"
          element={
            <ProtectedRouteUser>
              <Favorites />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="/orders"
          element={
            <ProtectedRouteUser>
              <Orders />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="/home/products/:id"
          element={
            <ProtectedRouteUser>
              <ProductsDetails />
            </ProtectedRouteUser>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectRouteAdmin>
              <Dashboard />
            </ProtectRouteAdmin>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/" element={<Navigate to="/landing" replace />} />
      <Route path="/landing" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
