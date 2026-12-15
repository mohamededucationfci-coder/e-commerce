// MUI
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import { Box, Container } from "@mui/material";
import { alpha } from "@mui/material/styles";

// Hook
import useOrders from "../hooks/Orders";

// Icon
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// Components
import SEO from "../components/SEO";

export default function Orders() {
  const orders = useOrders();

  const styleText = {
    fontFamily: "Lora",
    margin: 0,
  };

  const styleSection = {
    px: { xs: "12px", sm: "18px", lg: "24px" },
    py: { xs: "10px", lg: "12px" },
    bgcolor: alpha("#FF4085", 0.04),
  };

  const styleItemRow = {
    display: "grid",
    gridTemplateColumns: "auto auto 1fr",
    alignItems: "center",
    gap: { xs: "8px", lg: "12px" },
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, lg: 5 } }}>
      <SEO
        title="Your Orders"
        description="Track and review your bariq orders."
      />
      <Typography
        variant="h4"
        sx={{
          ...styleText,
          display: "inline-block",
          backgroundImage: "linear-gradient(60deg , #FF3988 , #FF0059)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          textTransform: "capitalize",
          fontSize: {
            xs: "22px",
            sm: "26px",
            lg: "30px",
          },
          fontWeight: 700,
          mb: { xs: "16px", lg: "24px" },
        }}
      >
        My Orders
      </Typography>

      {orders?.map((order) => (
        <Accordion
          key={order.id}
          disableGutters
          sx={{
            mb: { xs: "14px", lg: "20px" },
            border: "1px solid",
            borderColor: alpha("#FF4085", 0.18),
            borderRadius: "16px !important",
            boxShadow: "0 3px 12px rgba(255, 64, 133, 0.06)",
            overflow: "hidden",
            transition: "border-color 0.3s ease, box-shadow 0.3s ease",
            "&::before": { display: "none" },
            "&:hover": {
              borderColor: alpha("#FF4085", 0.4),
            },
            "&.Mui-expanded": {
              boxShadow: "0 6px 20px rgba(255, 64, 133, 0.12)",
            },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            sx={{
              minHeight: { xs: "58px", lg: "66px" },
              px: { xs: "12px", sm: "18px", lg: "24px" },
              bgcolor: "white",
              "&.Mui-expanded": {
                borderBottom: "1px solid",
                borderColor: alpha("#FF4085", 0.12),
              },
              "& .MuiAccordionSummary-expandIconWrapper": {
                color: "#FF4085",
              },
              "& .MuiAccordionSummary-content": {
                display: "grid",
                gridTemplateColumns: "1fr auto auto",
                alignItems: "center",
                columnGap: { xs: "14px", sm: "24px", lg: "36px" },
                mr: { xs: "8px", lg: "16px" },
              },
            }}
          >
            <Typography
              component="span"
              sx={{
                ...styleText,
                color: "#FF4085",
                fontSize: {
                  xs: "14px",
                  sm: "15px",
                  lg: "16px",
                },
                fontWeight: 700,
              }}
            >
              #{order.id.slice(-5, -1)}
            </Typography>

            <Typography
              component="span"
              sx={{
                ...styleText,
                px: { xs: "10px", lg: "14px" },
                py: "4px",
                borderRadius: "24px",
                textTransform: "capitalize",
                color: order.status === `pending` ? "#FFAE00" : "#009719",
                bgcolor: alpha(
                  order.status === `pending` ? "#FFAE00" : "#009719",
                  0.12,
                ),
                fontSize: {
                  xs: "12px",
                  lg: "13px",
                },
                fontWeight: 600,
              }}
            >
              {order.status}
            </Typography>

            <Typography
              component="span"
              sx={{
                ...styleText,
                color: "#FF0054",
                textTransform: "uppercase",
                fontSize: {
                  xs: "15px",
                  sm: "16px",
                  lg: "17px",
                },
                fontWeight: 700,
              }}
            >
              {order.summary.total}
            </Typography>
          </AccordionSummary>

          <Box sx={{ ...styleSection, ...styleItemRow }}>
            {["Product", "Quantity", "Price"].map((label, index) => (
              <Typography
                key={label}
                sx={{
                  ...styleText,
                  justifySelf: index === 2 ? "end" : "start",
                  color: "#93939E",
                  fontSize: {
                    xs: "12px",
                    lg: "13px",
                  },
                  fontWeight: 600,
                }}
              >
                {label}
              </Typography>
            ))}
          </Box>

          <Box sx={{ ...styleSection, pt: 0, display: "grid", gap: "10px" }}>
            {order?.items?.map((item) => (
              <AccordionDetails
                key={item.productId}
                sx={{
                  ...styleItemRow,
                  px: { xs: "12px", lg: "16px" },
                  py: { xs: "10px", lg: "12px" },
                  bgcolor: "white",
                  border: "1px solid",
                  borderColor: alpha("#FF4085", 0.12),
                  borderRadius: "12px",
                  transition: "border-color 0.3s ease",
                  "&:hover": {
                    borderColor: alpha("#FF4085", 0.35),
                  },
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    ...styleText,
                    textTransform: "capitalize",
                    fontSize: {
                      xs: "13px",
                      sm: "14px",
                      lg: "15px",
                    },
                    fontWeight: 600,
                  }}
                >
                  {item.name}
                </Typography>

                <Typography
                  component="span"
                  sx={{
                    ...styleText,
                    px: "8px",
                    py: "2px",
                    borderRadius: "24px",
                    color: "#FF4085",
                    bgcolor: alpha("#FF4085", 0.1),
                    fontSize: {
                      xs: "12px",
                      lg: "13px",
                    },
                    fontWeight: 600,
                  }}
                >
                  {item.quantity}
                </Typography>

                <Typography
                  component="span"
                  sx={{
                    ...styleText,
                    justifySelf: "end",
                    color: "#FF0054",
                    textTransform: "uppercase",
                    fontSize: {
                      xs: "13px",
                      sm: "14px",
                      lg: "15px",
                    },
                    fontWeight: 700,
                  }}
                >
                  {item.price}
                </Typography>
              </AccordionDetails>
            ))}
          </Box>

          <Box
            sx={{
              ...styleSection,
              display: "grid",
              gridTemplateColumns: "1fr auto",
              alignItems: "center",
              borderTop: "1px solid",
              borderColor: alpha("#FF4085", 0.12),
            }}
          >
            <Typography
              component="span"
              sx={{
                ...styleText,
                color: "#8F8F8F",
                fontSize: {
                  xs: "12px",
                  sm: "13px",
                  lg: "14px",
                },
                fontWeight: 500,
              }}
            >
              Shipping
            </Typography>

            <Typography
              component="span"
              sx={{
                ...styleText,
                color: "#FF0054",
                textTransform: "uppercase",
                fontSize: {
                  xs: "13px",
                  sm: "14px",
                  lg: "15px",
                },
                fontWeight: 700,
              }}
            >
              {order.summary.shipping}
            </Typography>
          </Box>
        </Accordion>
      ))}
    </Container>
  );
}
