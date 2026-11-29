// Image
import cartImg from "../assets/images/cartImg.png";

// MUI
import { Box, Container } from "@mui/material";

// Component
import CategoryBanner from "../components/CategoryBanner";

export default function CheckOut() {
  return (
    <Box>
      <Container maxWidth="xl">
        <CategoryBanner
          srcIMG={cartImg}
          title="shopping Cart"
          description="review your items, apply a promo code, and proceed to checkout."
        />
      </Container>
    </Box>
  );
}
