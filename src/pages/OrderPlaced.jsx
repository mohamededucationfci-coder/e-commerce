// MUI
import {
  Box,
  Container,
  Step,
  StepLabel,
  Stepper,
  Typography,
} from "@mui/material";

// Component
import Feature from "../components/Feature";
import Buttons from "../components/Button";
import SEO from "../components/SEO";

// Icon
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

// Style
import { Link } from "react-router-dom";

const PINK = "rgba(255, 0, 89, 1)";
const SERIF = "'Lora', serif";
const SANS = "'Inter', sans-serif";

const steps = [
  { id: 1, step: "Order Placed", icon: DoneOutlinedIcon },
  { id: 2, step: "Processing", icon: Inventory2OutlinedIcon },
  { id: 3, step: "Shipped", icon: LocalShippingOutlinedIcon },
  { id: 4, step: "Delivered", icon: HomeOutlinedIcon },
];

function StepIcon({ Icon, active, completed }) {
  const on = active || completed;
  return (
    <Box
      sx={{
        width: { xs: 28, sm: 32 },
        height: { xs: 28, sm: 32 },
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        color: on ? "#fff" : "#9e9e9e",
        bgcolor: on ? PINK : "#fff",
        border: on ? `1px solid ${PINK}` : "1px solid #bdbdbd",
        position: "relative",
        zIndex: 1,
      }}
    >
      <Icon sx={{ fontSize: { xs: 15, sm: 18 } }} />
    </Box>
  );
}

const buttonBase = {
  width: { xs: "100%", sm: "auto" },
  minWidth: { sm: 226 },
  height: 44,
  borderRadius: "6px",
  textTransform: "none",
  fontFamily: SERIF,
  fontWeight: 700,
  fontSize: 16,
  gap: "8px",
  boxShadow: "none",
};

export default function OrderPlaced() {
  const activeStep = 0;

  const placedAt = new Date().toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #ffffff 0%, #fff5f9 45%, #fde4f0 100%)",
        py: { xs: 4, md: 5 },
      }}
    >
      <SEO
        title="Order Placed"
        description="Thank you for your order. Your bariq purchase has been placed successfully."
      />
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: { xs: 3, md: 4 },
          textAlign: "center",
        }}
      >
        {/* Success icon */}
        <DoneOutlinedIcon
          sx={{
            fontSize: { xs: 36, sm: 48 },
            color: "#fff",
            background: "rgba(20, 191, 0, 1)",
            border: { xs: "8px solid", sm: "10px solid" },
            borderColor: "rgba(208, 243, 197, 1)",
            borderRadius: "50%",
            padding: { xs: "8px", sm: "10px" },
            boxSizing: "content-box",
          }}
        />

        {/* Title + text */}
        <Box>
          <Typography
            variant="h1"
            sx={{
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: { xs: 28, sm: 38, md: 46 },
              lineHeight: 1.2,
              color: "#000",
              mb: 1,
            }}
          >
            Order Placed{" "}
            <Box component="span" sx={{ color: PINK }}>
              Successfully!
            </Box>
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontFamily: SERIF,
              fontSize: { xs: 14, sm: 16 },
              color: "#444",
              lineHeight: 1.5,
            }}
          >
            Thank you for shopping with <b>Beauty Girls!</b>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: SERIF,
              fontSize: { xs: 14, sm: 16 },
              color: "#444",
              lineHeight: 1.5,
            }}
          >
            Your order has been placed and is being prepared.
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: SERIF,
              fontSize: { xs: 14, sm: 16 },
              color: "#444",
              mt: 0.5,
            }}
          >
            Cash on Delivery
          </Typography>
        </Box>

        {/* Stepper card */}
        <Box
          sx={{
            width: "100%",
            maxWidth: 700,
            px: { xs: 1, sm: 4 },
            py: { xs: 2, sm: 3 },
            borderRadius: "16px",
            border: "1px solid rgba(255, 0, 89, 0.12)",
            background: "rgba(255, 255, 255, 0.6)",
            backdropFilter: "blur(6px)",
          }}
        >
          <Stepper
            activeStep={activeStep}
            alternativeLabel
            sx={{
              "& .MuiStepConnector-root": {
                top: { xs: 14, sm: 16 },
                left: { xs: "calc(-50% + 18px)", sm: "calc(-50% + 22px)" },
                right: { xs: "calc(50% + 18px)", sm: "calc(50% + 22px)" },
              },
              "& .MuiStepConnector-line": {
                borderColor: PINK,
                borderTopWidth: 2,
              },
              "& .MuiStepLabel-label": {
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: { xs: 11, sm: 14 },
                color: "#000",
                mt: "6px !important",
              },
              "& .MuiStepLabel-label.Mui-active, & .MuiStepLabel-label.Mui-completed":
                {
                  color: PINK,
                  fontWeight: 700,
                },
              "& .MuiStepLabel-labelContainer": { px: 0 },
            }}
          >
            {steps.map((item, index) => (
              <Step key={item.id}>
                <StepLabel
                  slots={{
                    stepIcon: () => (
                      <StepIcon
                        Icon={item.icon}
                        active={index === activeStep}
                        completed={index < activeStep}
                      />
                    ),
                  }}
                >
                  {item.step}
                  {index === 0 && (
                    <Typography
                      component="div"
                      sx={{
                        fontFamily: SANS,
                        fontSize: { xs: 9, sm: 12 },
                        fontWeight: 400,
                        color: "#666",
                        mt: 0.25,
                      }}
                    >
                      {placedAt}
                    </Typography>
                  )}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        {/* Buttons */}

        <Link to="/home" style={{ textDecoration: "none", display: "block" }}>
          <Buttons
            disabled={false}
            variant="outlined"
            sx={{
              ...buttonBase,
              color: PINK,
              background: "#fff",
              border: `1px solid ${PINK}`,
              "&:hover": {
                background: "rgba(255, 0, 89, 0.05)",
                border: `1px solid ${PINK}`,
              },
            }}
            icon={<ShoppingBagOutlinedIcon />}
            title="Continue Shopping"
            type="button"
          />
        </Link>

        {/* Features bar */}
        <Box sx={{ width: "100%", maxWidth: 1000 }}>
          <Feature
            position="order"
            style={{
              background: "rgba(255, 255, 255, 0.7)",
              borderRadius: "16px",
              padding: "20px 16px",
              display: "grid",
              justifyItems: "center",
              textAlign: "left",
              gap: "20px 16px",
              gridTemplateColumns: {
                xs: "repeat(2, 1fr)",
                md: "repeat(4, 1fr)",
              },
            }}
          />
        </Box>
      </Container>
    </Box>
  );
}
