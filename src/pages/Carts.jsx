// Image
import cartImg from "../assets/images/cartImg.png";

// Component
import CategoryBanner from "../components/CategoryBanner";
import SEO from "../components/SEO";
import ProductCard from "../components/ProductCard";
import HeadSections from "../components/HeadSections";
import Feature from "../components/Feature";

// Context
import { Cart } from "../context/Cart";
import { CheckOut } from "../context/CheckOut";

// Hook
import { useContext, useEffect, useState } from "react";

// MUI

import {
  Container,
  Grid,
  Typography,
  CardActions,
  Button,
} from "@mui/material";

// Icon
import ElectricBoltOutlinedIcon from "@mui/icons-material/ElectricBoltOutlined";
export default function Carts() {
  const [quantity, setQuantity] = useState({});
  const { cartProduct } = useContext(Cart);
  const { handleOrderSummary } = useContext(CheckOut);
  useEffect(() => {
    setQuantity((prev) => {
      const next = { ...prev };
      cartProduct.forEach((item) => {
        next[item.product._id] = next[item.product._id] ?? 1;
      });
      return next;
    });
  }, [cartProduct]);
  return (
    <Grid
      container
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "24px",
      }}
    >
      <SEO
        title="Your Cart"
        description="Review the items in your bariq cart and proceed to checkout."
      />{" "}
      <Grid
        sx={{
          background: "#FDE7EF",
        }}
      >
        <Container maxWidth="xl">
          <CategoryBanner
            srcIMG={cartImg}
            title="shopping Cart"
            description="review your items, apply a promo code, and proceed to checkout."
          />
        </Container>
      </Grid>
      <Container
        maxWidth={"xl"}
        sx={{ display: "grid", gap: "12px", gridTemplateColumns: "1fr" }}
      >
        <HeadSections title={"Your Cart"} quantity={cartProduct.length} />

        {
          <Grid
            container
            spacing={{ xs: 0.5, md: 1 }}
            sx={{ alignContent: "center" }}
          >
            {cartProduct.length > 0 ? (
              <>
                {cartProduct.map((product) => (
                  <Grid key={product._id} size={{ xs: 12, md: 6, lg: 4 }}>
                    <ProductCard
                      position={`cart`}
                      quantity={quantity[product.product._id] ?? 1}
                      setQuantity={setQuantity}
                      style={{
                        position: "relative",
                        padding: { xs: "6px" },
                        border: "1px solid #E0E0E0",
                        borderRadius: "24px",
                        display: "grid",
                        gap: { xs: "4px" },
                        boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.07)",
                        gridTemplateColumns: {
                          xs: "130px 1fr",
                          md: "150px 1fr",
                          lg: "180px 1fr",
                        },
                        gridTemplateAreas: `"img content" "img added" `,
                      }}
                      border={{ borderRadius: "4px" }}
                      id={product.product._id}
                      url={product.product.images[0].url}
                      title={product.product.title}
                      description={product.product.description}
                      rating={product.product.rating}
                      ratingCount={product.product.ratingCount}
                      stock={product.product.stock}
                      price={product.product.price}
                      isAdded={product.product.isAdded}
                      isFavorite={product.product.isFavorite}
                    />
                  </Grid>
                ))}

                <Grid size={12}>
                  <CardActions
                    onClick={() =>
                      handleOrderSummary(
                        Object.fromEntries(
                          cartProduct.map((item) => [
                            item.product._id,
                            quantity[item.product._id] ?? 1,
                          ]),
                        ),
                      )
                    }
                  >
                    <Button
                      sx={{
                        padding: "5px 30px",
                        backgroundImage:
                          "linear-gradient(60deg , #FF3988 , #FF0059)",
                        color: "white",
                        gap: "2px",
                        textTransform: "capitalize",
                        fontSize: { xs: "14px" },
                        borderRadius: "24px",
                        fontWeight: 500,
                        "&.Mui-disabled": {
                          background: "#FF4085",
                          opacity: 0.7,
                          color: "white",
                        },
                      }}
                    >
                      <ElectricBoltOutlinedIcon />
                      buy now
                    </Button>
                  </CardActions>
                </Grid>
              </>
            ) : (
              <Grid
                sx={{
                  textTransform: "capitalize",
                  background: "rgba(252, 235, 245, 1)",
                  borderRadius: "16px",
                  width: "100%",
                  display: "grid",
                  placeItems: "center",
                  padding: { xs: "6px", sm: "8px", lg: "10px" },
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: "20px", sm: "24px", lg: "28px" },
                    fontWeight: 500,
                    textAlign: "center",
                  }}
                >
                  Your cart is empty !{" "}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: "14px", sm: "15px", lg: "16px" },
                    fontWeight: 400,
                    textAlign: "center",
                  }}
                >
                  looks like you haven't added anything to your cart yet. browse
                  our products and add your favorites.
                </Typography>
              </Grid>
            )}
          </Grid>
        }
        <Feature
          position="cart"
          style={{
            background: "rgba(252, 235, 245, 1)",
            display: "grid",
            justifyItems: "center",
            gap: "16px",
            gridTemplateColumns: {
              xs: "repeat(2,auto)",
              sm: "repeat(4,auto)",
            },
          }}
        />
      </Container>
    </Grid>
  );
}
