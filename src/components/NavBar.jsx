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
          textDecoration: position === "head" ? "underline" : undefined,
          textUnderlineOffset: "6px",
          color: colorLinkActive,
          textDecorationThickness: "1.5px",
        },
        gridTemplateColumns:
          position === "head"
            ? `repeat(${categories?.length + 1}, auto)`
            : undefined,
      }}
    >
      <NavLink to={`/home`}>home</NavLink>
      {categories?.map((category) => {
        return (
          <Box component="li" key={category._id}>
            <NavLink to={`home/${category._id}`}>{category.name}</NavLink>
          </Box>
        );
      })}
    </Box>
  );
}
