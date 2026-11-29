// Only Lg Screen

// Rout
import { Link } from "react-router-dom";

// Context
import { Favorite } from "../context/Favorite";
import { Cart } from "../context/Cart";

// MUI
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Box, IconButton, Rating } from "@mui/material";

// Icon
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import FavoriteOutlinedIcon from "@mui/icons-material/FavoriteOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CircularProgress from "@mui/material/CircularProgress";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ElectricBoltOutlinedIcon from "@mui/icons-material/ElectricBoltOutlined";

// Hook
import { useContext, useState } from "react";
import CounterQuantity from "./CounterQuantity";

export default function ProductCard({
  position,
  style,
  border,
  id,
  url,
  title,
  description,
  rating,
  ratingCount,
  stock,
  price,
  isAdded,
  isFavorite,
}) {
  const styleButton = {
    padding: "2px",
    width: "100%",
    backgroundImage: "linear-gradient(60deg , #FF3988 , #FF0059)",
    color: "white",
    gap: "2px",
    textTransform: "capitalize",
    fontSize: {
      xs: "14px",
    },
    borderRadius: "24px",
  };
  const styleCard = {
    position: "relative",
    padding: {
      xs: "6px",
    },
    border: "1px solid #E0E0E0",
    borderRadius: "24px",

    display: "grid",
    gap: { xs: "4px" },
    boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.07)",
  };
  const { handleAddFavorite, handleDeleteFavorite, favoriteLoading } =
    useContext(Favorite);
  const { handleAddCard, handleDeleteCard, cartLoading } = useContext(Cart);
  const [quantity, setQuantity] = useState(1);

  return (
    <Card sx={{ ...styleCard, ...style }}>
      <CardMedia
        sx={{
          ...{
            // lg
            height: { xs: "120px" },
            gridArea: "img",
          },
          ...border,
        }}
        image={url}
        title={title}
      />
      <CardContent
        sx={{
          gridArea: "content",
          padding: 0,
          display: "grid",
          gridTemplateColumns: "1fr",
        }}
      >
        <Typography
          gutterBottom
          variant="h3"
          sx={{
            fontFamily: "Inter",
            margin: 0,
            color: "#8F8F8F",
            textTransform: "capitalize",
            fontSize: {
              // lg
              xs: "12px",
            },
            fontWeight: 500,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontFamily: "Inter",
            fontWeight: "600",
            textTransform: "capitalize",
            fontSize: {
              // lg
              xs: "14px",
            },
          }}
        >
          {description}{" "}
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(3,auto)",
            justifyContent: "start",
            alignItems: "center",
            gap: "5px",
          }}
        >
          <Rating
            value={rating}
            readOnly
            sx={{
              fontFamily: "Inter",
              color: "#FFAE00",
              fontSize: { xs: "12px" },
            }}
          />
          <Typography
            component="span"
            sx={{
              fontFamily: "Inter",

              color: "#FF4085",
              fontSize: {
                xs: "12px",
              },
            }}
          >
            {rating}
          </Typography>
          <Typography
            component="span"
            sx={{
              fontFamily: "Inter",

              color: "#93939E",
              fontSize: {
                xs: "12px",
              },
            }}
          >
            {" "}
            ({ratingCount})
          </Typography>
        </Box>
        <Typography component="div">
          {stock > 0 ? (
            <Typography component="span" sx={{ color: "#009719" }}>
              in stock
            </Typography>
          ) : (
            <Typography component="span">out of stock</Typography>
          )}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "#FF0054",
            fontFamily: "Inter",
            textTransform: "uppercase",
            fontWeight: "600",
            fontSize: {
              //Lg
              xs: "16px",
            },
          }}
        >
          egp {price}
        </Typography>
        {position === `cart` || position === `details` ? (
          <Box>
            <CounterQuantity
              value={quantity}
              setQuantity={setQuantity}
            ></CounterQuantity>
          </Box>
        ) : (
          <></>
        )}
      </CardContent>
      <Box>
        {" "}
        <CardActions sx={{ padding: 0, gridArea: "added" }}>
          <Button
            disabled={cartLoading.includes(id)}
            onClick={() => {
              isAdded ? handleDeleteCard(id) : handleAddCard(id);
            }}
            sx={{
              ...styleButton,
              fontWeight: 500,
              padding:{xs:"6px 8px"},
              "&.Mui-disabled": {
                background: "#FF4085",
                opacity: 0.7,
                color: "white",
              },
            }}
          >
            {cartLoading.includes(id) ? (
              <CircularProgress size={20} sx={{ color: "white" }} />
            ) : (
              <ShoppingCartOutlinedIcon fontSize="small" />
            )}
            {isAdded ? "Added" : "Add to cart"}
          </Button>
        </CardActions>
        {position === "details" ? (
          <Link to={""} style={{ textDecoration: "none" }}>
            <CardActions>
              <Button sx={styleButton}>
                <ElectricBoltOutlinedIcon />
                buy now
              </Button>
            </CardActions>
          </Link>
        ) : (
          <></>
        )}
      </Box>
      <CardActions
        sx={{
          position: "absolute",
          top: "10px",
          right: "10px",
          padding: 0,
          display: "grid",
          placeContent: "center",
        }}
      >
        <IconButton
          disabled={favoriteLoading.includes(id)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={() => {
            isFavorite ? handleDeleteFavorite(id) : handleAddFavorite(id);
          }}
          sx={{
            padding: "4px",
            color: "#FF4085",
            "&.Mui-disabled": { color: "#FF4085", opacity: 0.7 },
          }}
        >
          {favoriteLoading.includes(id) ? (
            <CircularProgress size={24} sx={{ color: "#FF4085" }} />
          ) : isFavorite ? (
            <FavoriteOutlinedIcon />
          ) : (
            <FavoriteBorderOutlinedIcon />
          )}
        </IconButton>
      </CardActions>
      <Link to={`/home/products/${id}`}>
        <CardActions
          sx={{ padding: 0, position: "absolute", top: "10px", left: "10px" }}
        >
          <IconButton sx={{ color: "#FF4085" }}>
            <VisibilityOutlinedIcon />
          </IconButton>
        </CardActions>
      </Link>
    </Card>
  );
}
