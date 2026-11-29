// Hook
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";

// Function Services
import { responseProduct } from "../services/product";

// MUI
import { Box, Container, Grid } from "@mui/material";

// Context
import { RefreshProduct } from "../context/RefreshProduct";

// Component
import ProductCard from "../components/ProductCard";
import Feature from "../components/Feature";

export default function ProductsDetails() {
  const { id } = useParams();
  const { refresh } = useContext(RefreshProduct);
  const [dataProduct, setDataProduct] = useState([]);
  useEffect(() => {
    async function handleProduct() {
      try {
        const response = await responseProduct(id);
        setDataProduct(response.data.data);
        console.log(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    handleProduct();
  }, [id, refresh]);
  return (
    <Box>
      <Container maxWidth="lg">
        <Grid container sx={{}}>
          <Grid>
            <ProductCard
              position="details"
              style={{
                gridTemplateColumns: "repeat(2,1fr)",
                gridTemplateAreas: `"img content" "img added"`,
              }}
              border
              id={dataProduct._id}
              url={dataProduct?.images?.[0]?.url}
              title={dataProduct.title}
              description={dataProduct.description}
              rating={dataProduct.rating}
              ratingCount={dataProduct.ratingCount}
              stock={dataProduct.stock}
              price={dataProduct.price}
              isAdded={dataProduct.isAdded}
              isFavorite={dataProduct.isFavorite}
            />
          </Grid>
          <Grid>
            <Feature />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
