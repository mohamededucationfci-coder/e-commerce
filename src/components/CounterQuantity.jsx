// MUI
import { Box, IconButton, Typography } from "@mui/material";

// Icon
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import RemoveOutlinedIcon from "@mui/icons-material/RemoveOutlined";

export default function CounterQuantity({ value, setQuantity }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(2,auto)",
        justifyContent: "start",
        alignItems: "center",
      }}
    >
      <Typography variant="body1">Quantity:</Typography>
      <Box>
        <IconButton
          onClick={() => {
            setQuantity(++value);
          }}
        >
          <AddOutlinedIcon />
        </IconButton>
        {value}
        <IconButton
          onClick={() => {
            if (value > 0) {
              setQuantity(--value);
            }
          }}
        >
          <RemoveOutlinedIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
