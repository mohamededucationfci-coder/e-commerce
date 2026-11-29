// Image
import cartImg from "../assets/images/cartImg.png";

// Component
import CategoryBanner from "../components/CategoryBanner";
import ProductCard from "../components/ProductCard";
import HeadSections from "../components/HeadSections";
import Feature from "../components/Feature";

// Context
import { Cart } from "../context/Cart";

// Hook
import { useContext } from "react";

// MUI
import { Container, Grid, Typography } from "@mui/material";

export default function Carts() {
  const { cartProduct } = useContext(Cart);
  console.log(cartProduct);
  return (
    <Grid
      container
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr",
      }}
    >
      {" "}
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
      <Container maxWidth="xl">
        <Grid>
          <HeadSections title={"Your Cart"} quantity={cartProduct.length} />

          {
            <Grid
              container
              spacing={{ xs: 0.5, md: 1 }}
              sx={{ alignContent: "center" }}
            >
              {cartProduct.length > 0 ? (
                Array.isArray(cartProduct) &&
                cartProduct
                  .filter((item) => item?.product)
                  .map((product) => {
                    return (
                      <Grid key={product._id} size={{ xs: 12, md: 6, lg: 4 }}>
                        <ProductCard
                          position={`cart`}
                          style={{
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
                    );
                  })
              ) : (
                <Grid
                  sx={{
                    background: "#FDE7EF",
                    borderRadius: "16px",
                    width: "100%",
                    display: "grid",
                    placeItems: "center",
                    padding: {
                      xs: "8px",
                      md: "12px",
                      lg: "16px",
                    },
                  }}
                >
                  <Typography variant="h4">Your cart is empty! </Typography>
                  <Typography variant="body1">
                    looks like you haven't added anything to your cart yet.
                    browse our products and add your favorites.
                  </Typography>
                </Grid>
              )}
            </Grid>
          }
          <Feature
            style={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2,auto)",
                sm: "repeat(4,auto)",
              },
            }}
          />
        </Grid>
      </Container>
    </Grid>
  );
}
