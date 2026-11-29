// Only Lg Screen

import { Box, Typography } from "@mui/material";

export default function HeadSections({ quantity, title }) {
  const styleHead = {
    fontFamily: "Lora",
    fontWeight: "600",
    fontSize: {
      xs: "20px",
    },
  };
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(2,auto)",
        gap: "10px",
        justifyContent: "start",
        alignItems: "center",
        textTransform: "capitalize",
      }}
    >
      <Typography sx={styleHead} variant="h3">
        {title}{" "}
      </Typography>
      {quantity && (
        <Typography
          sx={{ ...styleHead, color: "#FF0065" }}
          component="span"
        >{`${quantity} ( items )`}</Typography>
      )}
    </Box>
  );
}
