// MUI
import { Box, Container, Grid } from "@mui/material";

// Component
import CategoryBanner from "../components/CategoryBanner";
import HeadSections from "../components/HeadSections";
import SubCategoryCard from "../components/SubCategoryCard";

// IMG
import beautyimghome from "../assets/images/beautyimghome.jpg";

// Hook
import { useContext, useEffect, useState } from "react";

// Function Services
import { responseAllProducts } from "../services/product";

// Context
import { Category } from "../context/Category";
import ProductCard from "../components/ProductCard";
import { RefreshProduct } from "../context/RefreshProduct";

export default function Home() {
  const { categories } = useContext(Category);
  const [dataProduct, setDataProduct] = useState([]);
  const { refresh } = useContext(RefreshProduct);

  useEffect(() => {
    async function handleProduct() {
      try {
        const response = await responseAllProducts();
        setDataProduct(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    handleProduct();
  }, [refresh]);

  return (
    <Box
      sx={{ display: "grid", gridTemplateColumns: "1fr", gap: { xs: "24px" } }}
    >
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
          <HeadSections title={"best sellers"} quantity={""} />
        </Box>
        <Grid container spacing={{ xs: 0.5, md: 1 }}>
          {dataProduct?.map((product) => {
            return product.rating > 3 ? (
              <Grid key={product._id} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
                <ProductCard
                  style={{
                    gridTemplateColumns: "1fr",
                    gridTemplateAreas: `"img" "content" "added"`,
                  }}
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
            ) : (
              <></>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
