// Image
import FavoriteImgBanner from "../assets/images/FavoriteImgBanner.jpg";

// Component
import CategoryBanner from "../components/CategoryBanner";
import ProductCard from "../components/ProductCard";
import HeadSections from "../components/HeadSections";
import SEO from "../components/SEO";

// Context
import { Favorite } from "../context/Favorite";

// Hook
import { useContext } from "react";

// MUI
import { Container, Grid, Typography } from "@mui/material";

export default function Favorites() {
  const { favoriteProduct } = useContext(Favorite);
  return (
    <Grid
      container
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: { xs: "24px" },
      }}
    >
      <SEO
        title="Your Favorites"
        description="View the beauty products you saved at bariq."
      />{" "}
      <Grid
        sx={{
          background: "#FDE7EF",
        }}
      >
        <Container maxWidth="xl">
          <CategoryBanner
            srcIMG={FavoriteImgBanner}
            title="my wishlist"
            description="Your saved favorites in one place. Shop them anytime!"
          />
        </Container>
      </Grid>
      <Container
        maxWidth={"xl"}
        sx={{ display: "grid", gap: "12px", gridTemplateColumns: "1fr" }}
      >
        <HeadSections title={"my wishlist"} quantity={favoriteProduct.length} />

        <Grid container spacing={{ xs: 0.5, md: 1 }}>
          {favoriteProduct.length > 0 ? (
            Array.isArray(favoriteProduct) &&
            favoriteProduct.map((product) => {
              return (
                <Grid key={product._id} size={{ xs: 12, md: 6, lg: 4 }}>
                  <ProductCard
                    style={{
                      position: "relative",
                      padding: {
                        xs: "6px",
                      },
                      border: "1px solid #E0E0E0",
                      borderRadius: "24px",

                      display: "grid",
                      gap: { xs: "4px" },
                      boxShadow: "0 6px 16px 0 rgba(0, 0, 0, 0.07)",

                      gridTemplateColumns: {
                        sx: "120px 1fr",
                        md: "150px 1fr",
                        lg: "180px 1fr",
                      },
                      gridTemplateAreas: `"img content" "img added" `,
                    }}
                    border={{ borderRadius: "4px" }}
                    id={product._id}
                    url={product.images[0].url}
                    title={product.title}
                    description={product.description}
                    rating={product.rating}
                    ratingCount={product.ratingCount}
                    stock={product.stock}
                    price={product.price}
                    isAdded={product.isAdded}
                    isFavorite={product.isFavorite}
                  />
                </Grid>
              );
            })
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
                no items in your wishlist yet !
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: "14px", sm: "15px", lg: "16px" },
                  fontWeight: 400,
                  textAlign: "center",
                }}
              >
                Start adding your favorite products by clicking the ♡ icon while
                shopping.
              </Typography>
            </Grid>
          )}
        </Grid>
      </Container>
    </Grid>
  );
}
