import { Box, Grid, Typography } from "@mui/material";

export default function OrderSummary({
  numItems,
  Subtotal,
  Shipping,
  Discount,
  Total,
}) {
  return (
    <Grid container sx={{ alignItems: "start" }}>
      <Grid
        sx={{
          width: "100%",
          textTransform: "capitalize",
          background: "#FFF5F8",
          padding: { md: "20px" },
          gap: { md: "12px" },
          borderRadius: "16px",
          border: "1px solid #DEDBE3",
        }}
      >
        <Typography
          variant="h4"
          sx={{ fontWidth: "bold", fontSize: { lg: "23px" } }}
        >
          OrderSummary
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: { md: "9px" },
          }}
        >
          {" "}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2,auto)",
              justifyContent: "space-between",
              fontSize: { lg: "15px" },
            }}
          >
            <Typography component="h5">Subtotal ({numItems} Items)</Typography>
            <Typography component="span" sx={{ fontWeight: "bold" }}>
              EGP {Subtotal}
            </Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2,auto)",
              justifyContent: "space-between",
              fontSize: { lg: "15px" },
            }}
          >
            <Typography component="h5">Shipping ⓘ</Typography>
            <Typography component="span">EGP {Shipping}</Typography>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(2,auto)",
              justifyContent: "space-between",
              fontSize: { lg: "15px" },
              fontWeight: "bold",
              color: "#008900",
            }}
          >
            <Typography component="h5">Discount</Typography>
            <Typography component="span">− EGP {Discount}</Typography>
          </Box>
        </Box>
        <Box component={"hr"} sx={{ background: "#DEDBE3" }} />
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(2,auto)",
            justifyContent: "space-between",
            fontWidth: "bold",
            fontSize: { lg: "23px" },
          }}
        >
          <Typography component="h4">Total</Typography>
          <Typography component="span" sx={{ color: "#FF0065" }}>
            EGP {Total}
          </Typography>
        </Box>
      </Grid>
      <Grid></Grid>
    </Grid>
  );
}
