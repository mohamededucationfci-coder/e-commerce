// Context
import { RefreshProduct } from "../context/RefreshProduct";

// Component
import ProductCard from "../components/ProductCard";
import CategoryBanner from "../components/CategoryBanner";
import SubCategoryCard from "../components/SubCategoryCard";
import HeadSections from "../components/HeadSections";

// Function
import responseCategory from "../services/categoryService";

// Hook
import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";

// MUI
import { Box, Container, Grid } from "@mui/material";

export default function Category() {
  const { refresh } = useContext(RefreshProduct);
  const [productCategory, setProductCategory] = useState([]);
  const [dataBanner, setDataBanner] = useState();
  const [dataSubCategory, setDataSubCategory] = useState();

  const { id } = useParams();
  useEffect(() => {
    const Token = localStorage.getItem("Token");
    async function handleCategory() {
      try {
        const response = await responseCategory({ id, Token });
        setProductCategory(response.data.data);
        setDataBanner(response.data.data.banner);
        setDataSubCategory(response.data.data.images);
      } catch (error) {
        console.log(error);
      }
    }
    handleCategory();
  }, [id, refresh]);
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: { xs: "24px" },
      }}
    >
      <Box
        sx={{
          background: "#FFF2F6",
        }}
      >
        <Container maxWidth="xl">
          <CategoryBanner
            category={true}
            srcIMG={
              typeof dataBanner?.image === "string"
                ? dataBanner.image
                : dataBanner?.image?.url
            }
            title={dataBanner?.title}
            description={dataBanner?.description}
          />
        </Container>
      </Box>
      <Container maxWidth="xl">
        <Grid container spacing={1}>
          {dataSubCategory?.map((card) => {
            return (
              <Grid key={card._id} size={{ xs: 12, sm: 6, md: 4, lg: 12 / 5 }}>
                <SubCategoryCard
                  position="category"
                  srcIMG={card.url}
                  title={card?.name}
                  description={card?.description}
                />
              </Grid>
            );
          })}
        </Grid>
      </Container>
      <Container
        maxWidth={"xl"}
        sx={{ display: "grid", gap: "12px", gridTemplateColumns: "1fr" }}
      >
        <Box>
          <HeadSections
            quantity={productCategory?.products?.length}
            title={productCategory?.name}
          />
        </Box>
        <Grid container spacing={{ xs: 1 }}>
          {productCategory?.products?.map((product) => {
            return (
              <Grid key={product._id} size={{ xs: 6, sm: 4, md: 3, lg: 2 }}>
                <ProductCard
                  style={{
                    gridTemplateColumns: "1fr",
                    height: "100%",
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
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
}
