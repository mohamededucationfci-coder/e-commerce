// Custom Hook
import useHome from "../hooks/Home";

// MUI
import { Box, Container, Grid } from "@mui/material";

// Component
import CategoryBanner from "../components/CategoryBanner";
import HeadSections from "../components/HeadSections";
import SubCategoryCard from "../components/SubCategoryCard";
import SEO from "../components/SEO";

// IMG
import beautyimghome from "../assets/images/beautyimghome.jpg";

// Hook
import { useContext, useMemo } from "react";

// Context
import { Category } from "../context/Category";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const { categories } = useContext(Category);
  const { dataProduct } = useHome();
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
    gridTemplateColumns: "1fr",
    gridTemplateAreas: `"img" "content" "added"`,
  };

  const topRate = useMemo(() => {
    return dataProduct.filter((product) => {
      return product.rating > 3;
    });
  }, [dataProduct]);

  return (
    <Box
      sx={{ display: "grid", gridTemplateColumns: "1fr", gap: { xs: "24px" } }}
    >
      <SEO
        title="Beauty & Makeup Store"
        description="Shop foundation, lipstick, eyeshadow and more at bariq. New arrivals and best sellers with fast delivery across Egypt."
      />
      <Box sx={{ background: "#FFF2F6" }}>
        <Container maxWidth="xl">
          <CategoryBanner
            category={false}
            srcIMG={beautyimghome}
            title={" Discover Your Natural Glow"}
            description="Explore beauty essentials, skincare favorites, and cute little finds made for you."
          />
        </Container>
      </Box>
      <Container
        maxWidth="xl"
        sx={{ display: "grid", gap: "12px", gridTemplateColumns: "1fr" }}
      >
        <Box>
          <HeadSections
            title={"Shop by Category"}
            quantity={categories.length}
          />
        </Box>
        <Grid container spacing={1}>
          {categories?.map((category) => {
            return (
              <Grid
                key={category._id}
                size={{ xs: 12, sm: 6, md: 4, lg: 12 / 5 }}
              >
                <SubCategoryCard
                  key={category._id}
                  id={category._id}
                  position="home"
                  srcIMG={category?.banner?.image?.url}
                  title={category.name}
                />
              </Grid>
            );
          })}
        </Grid>
      </Container>
      <Container
        maxWidth="xl"
        sx={{ display: "grid", gap: "12px", gridTemplateColumns: "1fr" }}
      >
        <Box>
          <HeadSections title={"best sellers"} quantity={topRate.length} />
        </Box>
        <Grid container spacing={{ xs: 0.5, md: 1 }}>
          {topRate.map((product) => {
            return (
              <Grid key={product._id} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
                <ProductCard
                  style={styleCard}
                  border={{ borderRadius: "4px 4px 0 0" }}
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
          })}
        </Grid>
      </Container>
    </Box>
  );
}
