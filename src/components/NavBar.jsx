// Hook
import { useContext } from "react";

// Context
import { Category } from "../context/Category";

// MUI
import { Box } from "@mui/material";
import { NavLink } from "react-router-dom";

export default function NavBar({ position, sx, colorLink, colorLinkActive }) {
  const { categories } = useContext(Category);
  const count = (categories?.length ?? 0) + 2;

  return (
    <Box
      component="ul"
      sx={{
        ...sx,
        ...(position === "head" && {
          gridTemplateColumns: {
            xs: "repeat(4, auto)",
            md: `repeat(${count}, auto)`,
          },
        }),
        "& a": {
          textDecoration: "none",
          color: colorLink,
        },
        "& a.active": {
          background: colorLinkActive,
          padding: "5px 15px",
          borderRadius: "12px",
          color: "#ffffff",
        },
      }}
    >
      <Box component="li">
        <NavLink to="/home" end>
          home
        </NavLink>
      </Box>

      {categories?.map((category) => (
        <Box component="li" key={category._id}>
          <NavLink to={`/${category._id}`}>{category.name}</NavLink>
        </Box>
      ))}

      <Box component="li">
        <NavLink to="/orders">orders</NavLink>
      </Box>
    </Box>
  );
}
