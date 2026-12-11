// React
import { lazy } from "react";

// React Route
import { Routes, Route, Navigate } from "react-router-dom";

// Protected
import ProtectedRouteUser from "./ProtectedRouteUser.jsx";
import ProtectRouteAdmin from "./ProtectRouteAdmin.jsx";

// LayOut
import LayoutUser from "../layouts/LayoutUser";

// Components
const Register = lazy(() => import("../pages/Register"));
const Login = lazy(() => import("../pages/Login"));
const Home = lazy(() => import("../pages/Home"));
const Category = lazy(() => import("../pages/Category.jsx"));
const Carts = lazy(() => import("../pages/Carts.jsx"));
const Favorites = lazy(() => import("../pages/Favorites.jsx"));
const Dashboard = lazy(() => import("../pages/Dashboard.jsx"));
const ProductsDetails = lazy(() => import("../pages/ProductDetails.jsx"));
const Landing = lazy(() => import("../pages/Landing.jsx"));
const NotFound = lazy(() => import("../pages/NotFound.jsx"));
const CheckOuts = lazy(() => import("../pages/CheckOut.jsx"));
const OrderPlaced = lazy(() => import("../pages/OrderPlaced.jsx"));
const Orders = lazy(() => import("../pages/Orders.jsx"));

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
