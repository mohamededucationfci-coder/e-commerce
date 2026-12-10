import { Box, Typography } from "@mui/material";

// Icon
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

const SERIF = "'Lora', Georgia, serif";
const SANS = "'Inter', Arial, sans-serif";
const PINK = "#FF0065";

const rowSx = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "8px",
  fontSize: { xs: 13, sm: 14, lg: 15 },
  "& .MuiTypography-root": {
    fontSize: "inherit",
    fontFamily: "inherit",
    lineHeight: 1.4,
  },
};

export default function OrderSummary({
  numItems,
  Subtotal,
  Shipping,
  Discount,
  Total,
}) {
  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-EG", {
      maximumFractionDigits: 2,
    }).format(Number(value ?? 0));

  return (
    <Box
      sx={{
        width: "100%",
        boxSizing: "border-box",
        display: "grid",
        gap: { xs: "14px", md: "16px" },
        padding: { xs: "18px", sm: "22px" },
        background: "#F7F6F8",
        border: "1px solid #DEDBE3",
        borderRadius: "16px",
        fontFamily: SANS,
      }}
    >
      {/* Title */}
      <Typography
        variant="h4"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          fontFamily: SERIF,
          fontWeight: 700,
          fontSize: { xs: 18, sm: 20, lg: 23 },
          "& svg": { color: PINK, fontSize: { xs: 24, lg: 28 } },
        }}
      >
        <ReceiptLongOutlinedIcon />
        Order Summary
      </Typography>

      {/* Rows */}
      <Box sx={{ display: "grid", gap: "12px" }}>
        <Box sx={rowSx}>
          <Typography component="span">Subtotal ({numItems} Items)</Typography>
          <Typography
            component="span"
            sx={{ fontWeight: 700, whiteSpace: "nowrap" }}
          >
            EGP {formatCurrency(Subtotal)}
          </Typography>
        </Box>

        <Box sx={rowSx}>
          <Typography
            component="span"
            sx={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            Shipping
            <InfoOutlinedIcon sx={{ fontSize: 15, color: "#777" }} />
          </Typography>
          <Typography
            component="span"
            sx={{ fontWeight: 700, whiteSpace: "nowrap" }}
          >
            EGP {formatCurrency(Shipping)}
          </Typography>
        </Box>

        <Box
          sx={{
            ...rowSx,
            color: "#008900",
            "& .MuiTypography-root": {
              fontSize: "inherit",
              fontFamily: "inherit",
              fontWeight: 700,
              lineHeight: 1.4,
            },
          }}
        >
          <Typography component="span">Discount</Typography>
          <Typography component="span" sx={{ whiteSpace: "nowrap" }}>
            − EGP {formatCurrency(Discount)}
          </Typography>
        </Box>
      </Box>

      <Box
        component="hr"
        sx={{ border: 0, borderTop: "1px solid #DEDBE3", m: 0, width: "100%" }}
      />

      {/* Total */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          fontFamily: SERIF,
          fontSize: { xs: 20, sm: 22, lg: 24 },
          "& .MuiTypography-root": {
            fontSize: "inherit",
            fontFamily: "inherit",
            fontWeight: 700,
          },
        }}
      >
        <Typography component="span">Total</Typography>
        <Typography
          component="span"
          sx={{
            color: PINK,
            whiteSpace: "nowrap",
            fontSize: { xs: 24, sm: 28, lg: 30 },
          }}
        >
          EGP {formatCurrency(Total)}
        </Typography>
      </Box>
    </Box>
  );
}
