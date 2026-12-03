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

// Icon
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import DoneOutlinedIcon from "@mui/icons-material/DoneOutlined";
import WebhookIcon from "@mui/icons-material/Webhook";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

// Style
import { styleButton } from "../styles/ButtonStyle";
import { Link } from "react-router-dom";

export default function OrderPlaced() {
  const steps = [
    { id: 1, step: "Order Placed", icon: DoneOutlinedIcon },
    { id: 2, step: "Processing", icon: WebhookIcon },
    { id: 3, step: "Shipped", icon: LocalShippingOutlinedIcon },
    { id: 4, step: "Delivered", icon: HomeOutlinedIcon },
  ];

  function StepIcon({ Icon, active, completed }) {
    return (
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          color: "#fff",
          bgcolor: active || completed ? "rgba(255, 0, 89, 1)" : "#9e9e9e",
        }}
      >
        <Icon fontSize="small" />
      </Box>
    );
  }

  const activeStep = 3;

  return (
    <Container maxWidth="xl">
      <DoneOutlinedIcon
        sx={{
          fontSize: 48,
          color: "#fff",
          background: "rgba(20, 191, 0, 1)",
          border: "10px solid rgba(208, 243, 197, 1)",
          borderRadius: "50%",
          padding: "10px",
          boxSizing: "content-box",
        }}
      />
      <Typography variant="h1"></Typography>
      <Box>
        <Typography variant="body1">
          Thank you for shopping with Beauty Girls!
        </Typography>
        <Typography variant="body1">
          Your order has been placed and is being prepared.
        </Typography>
        <Typography variant="body1">Cash on Delivery </Typography>
      </Box>
      <Box sx={{ width: "100%" }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((item, index) => (
            <Step key={item.id}>
              <StepLabel
                icon={
                  <StepIcon
                    Icon={item.icon}
                    active={index === activeStep}
                    completed={index < activeStep}
                  />
                }
              >
                {item.step}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Box>{" "}
      <Link to={"/home"}>
        <Buttons
          disabled={false}
          variant="contained"
          sx={{
            gridArea: "button",
            ...styleButton,
          }}
          icon={<WorkOutlineOutlinedIcon />}
          title="Continue Shopping"
          type="button"
        />
      </Link>
      <Feature
        style={{
          display: "grid",
          justifyItems: "center",
          gridTemplateColumns: {
            xs: "repeat(2,auto)",
            sm: "repeat(4,auto)",
          },
        }}
      />
    </Container>
  );
}
