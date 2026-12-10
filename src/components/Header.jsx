// Styles
import { inputsStyles } from "../styles/inputsStyle";

// MUI
import { Badge, Box, Container, IconButton } from "@mui/material";

// Component
import NavBar from "./NavBar";
import BrandLogo from "./BrandLogo";
import TextFields from "./textfield";

// Icon
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import SearchIcon from "@mui/icons-material/Search";
import LogoutIcon from "@mui/icons-material/Logout";

// Route
import { Link, useNavigate } from "react-router-dom";

// Context
import { Cart } from "../context/Cart";
import { Favorite } from "../context/Favorite";

// Hook
import { useContext, useState } from "react";

export default function Header() {
  const { cartProduct } = useContext(Cart);
  const { favoriteProduct } = useContext(Favorite);
  const navigate = useNavigate();
  const [valueSearch, setValueSearch] = useState("");
  function handleSearchInput(event) {
    setValueSearch(event.target.value);
  }
  const handleLogout = () => {
    localStorage.removeItem("Token");
    navigate("/login", { replace: true });
  };
  return (
    <Box component="header">
      <Container
        maxWidth="lg"
        sx={{
          paddingTop: { xs: "10px", md: "16px" },
          paddingBottom: { xs: "8px", md: "12px" },
          display: "grid",
          alignItems: "center",
          gridTemplateColumns: "repeat(3,auto)",
          rowGap: "12px",
          gridTemplateAreas: {
            xs: `"brandLogo . Icons" "textFields textFields textFields" "navBar navBar navBar"`,
            sm: `"brandLogo textFields Icons" "navBar navBar navBar"`,
          },
        }}
      >
        <Box sx={{ gridArea: "brandLogo" }}>
          <BrandLogo
            variant="body1"
            sx={{ fontSize: "28px", fontFamily: "Lora" }}
          />
        </Box>
        <Box component="form" sx={{ gridArea: "textFields" }}>
          <TextFields
            sx={inputsStyles}
            type="search"
            value={valueSearch}
            label=""
            icon={<SearchIcon />}
            onChange={handleSearchInput}
          />
        </Box>
        <Box
          sx={{
            gridArea: "Icons",
            textAlign: "end",
            display: "grid",
            alignItems: "center",
            gridTemplateColumns: "repeat(4,auto)",
            justifyContent: "end",
            gap: "5px",
          }}
        >
          <IconButton
            component={Link}
            to="home/cart"
            aria-label="show 4 unread messages"
          >
            <Badge
              badgeContent={cartProduct.length}
              showZero
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#FF0050",
                  color: "#fff",
                },
              }}
            >
              <ShoppingCartOutlinedIcon sx={{ color: "#090909" }} />
            </Badge>
          </IconButton>
          <IconButton
            component={Link}
            to="home/favorite"
            aria-label="show 4 unread messages"
          >
            <Badge
              badgeContent={favoriteProduct.length}
              showZero
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "#FF0050",
                  color: "#fff",
                },
              }}
            >
              <FavoriteBorderOutlinedIcon sx={{ color: "#090909" }} />
            </Badge>
          </IconButton>

          <LogoutIcon
            onClick={() => {
              handleLogout();
            }}
          />
        </Box>
        <Box sx={{ gridArea: "navBar" }}>
          <NavBar
            position="head"
            sx={{
              listStyle: "none",
              padding: 0,
              margin: 0,
              display: "grid",
              fontFamily: "Inter",
              textTransform: "capitalize",
              justifyContent: "center",
              gap: { xs: "10px", sm: "15", md: "20px", lg: "28px" },
              fontSize: "16px",
            }}
            colorLink="#080808"
            colorLinkActive="#FF0050"
          />
        </Box>
      </Container>
    </Box>
  );
}
