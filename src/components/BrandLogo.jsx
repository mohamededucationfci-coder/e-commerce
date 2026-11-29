// MUI
import { Box, Typography } from "@mui/material";

export default function BrandLogo({ variant, sx }) {
  return (
    <Box sx={{}}>
      <Typography variant={variant} sx={{ ...sx, textTransform: "capitalize" }}>
        bariq
      </Typography>
    </Box>
  );
}
