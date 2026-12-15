// Hook
import { useContext } from "react";

// Context
import { Category } from "../context/Category";

// MUI
import { Box } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function NavBar({ position, sx, colorLink, colorLinkActive }) {
  const { categories } = useContext(Category);
  return (
    <Box
      component="ul"
      sx={{
        ...sx,
        "& a": {
          textDecoration: "none",
          color: colorLink,
        },
        "& a.active": {
          textDecoration: "none",
          textUnderlineOffset: "6px",
          background: colorLinkActive,
          textDecorationThickness: "1.5px",
          padding: "5px 15px",
          borderRadius: "12px",
          color: "#ffffff",
        },
        gridTemplateColumns:
          position === "head"
            ? `repeat(${categories?.length + 2}, auto)`
            : undefined,
      }}
    >
      <NavLink to={`/home`}>home</NavLink>
      {categories?.map((category) => {
        return (
          <Box component="li" key={category._id}>
            <NavLink to={`/${category._id}`}>{category.name}</NavLink>
          </Box>
        );
      })}
      <NavLink to={`/orders`}>orders</NavLink>
    </Box>
  );
}
