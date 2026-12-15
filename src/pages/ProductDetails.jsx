// Hook
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";

// Function Services
import { responseProduct } from "../services/product";

// MUI
import { Box, Button, CardActions, Container, Grid } from "@mui/material";

// Context
import { RefreshProduct } from "../context/RefreshProduct";
import { CheckOut } from "../context/CheckOut";

// Component
import ProductCard from "../components/ProductCard";
import Feature from "../components/Feature";
import SEO from "../components/SEO";

// Icon
import ElectricBoltOutlinedIcon from "@mui/icons-material/ElectricBoltOutlined";

export default function ProductsDetails() {
  const { id } = useParams();
  const { refresh } = useContext(RefreshProduct);
  const [dataProduct, setDataProduct] = useState({});
  const [quantity, setQuantity] = useState({});
  const { handleOrderSummary } = useContext(CheckOut);

  useEffect(() => {
    async function handleProduct() {
      try {
        const response = await responseProduct(id);
        setDataProduct(response.data.data);
      } catch (error) {
        console.log(error);
      }
    }
    handleProduct();
  }, [id, refresh]);

  useEffect(() => {
    if (dataProduct._id) {
      setQuantity((prev) => ({
        [dataProduct._id]: prev[dataProduct._id] ?? 1,
      }));
    }
  }, [dataProduct._id]);

  return (
    <Box>
      <SEO title={dataProduct.title} description={dataProduct.title} />
      <Container
        maxWidth="md"
        sx={{ paddingBlock: { xs: "24px", md: "40px" } }}
      >
        <Grid container spacing={{ xs: 3, md: 5 }}>
          <Grid size={{ xs: 12, sm: 9 }}>
            <ProductCard
              position="details"
              quantity={quantity[dataProduct._id] ?? 1}
              setQuantity={setQuantity}
              style={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "140px minmax(0, 1fr)",
                  md: "160px minmax(0, 1fr)",
                  lg: "200px minmax(0, 1fr)",
                },
                gridTemplateAreas: {
                  xs: `"img" "content"`,
                  sm: `"img content"`,
                },
                gap: { xs: "16px", sm: "24px" },
                padding: 0,
                border: "none",
                boxShadow: "none",
                background: "transparent",
                overflow: "visible",

                "& .MuiCardMedia-root": {
                  width: "100%",
                  height: "auto",
                  aspectRatio: "1 / 1",
                  maxWidth: { xs: "160px", sm: "100%" },
                  justifySelf: { xs: "center", sm: "stretch" },
                  alignSelf: "start",
                  borderRadius: "20px",
                },

                "& > .MuiBox-root": {
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  minWidth: 0,
                },
              }}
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
            <CardActions>
              <Button
                disabled={!dataProduct._id}
                onClick={() => handleOrderSummary(quantity)}
                sx={{
                  padding: "5px 30px",
                  backgroundImage: "linear-gradient(60deg , #FF3988 , #FF0059)",
                  color: "white",
                  gap: "2px",
                  textTransform: "capitalize",
                  fontSize: {
                    xs: "14px",
                  },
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
          <Grid size={{ xs: 12, sm: 3 }}>
            <Feature
              style={{
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, 1fr)" },
                gap: "24px",
                alignContent: "start",
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
