import { Navigate } from "react-router-dom";

export default function ProtectRouteAdmin({ children }) {
  const Token = window.localStorage.getItem("Token");
  const Role = window.localStorage.getItem("Role");
  if (Token && Role === `Admin`) {
    return children;
  } else {
    return <Navigate to={"/login"} replace />;
  }
}
