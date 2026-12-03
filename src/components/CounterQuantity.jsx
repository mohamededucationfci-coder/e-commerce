// MUI
import { Box, IconButton, Typography } from "@mui/material";

// Icon
import AddOutlinedIcon from "@mui/icons-material/AddOutlined";
import RemoveOutlinedIcon from "@mui/icons-material/RemoveOutlined";

export default function CounterQuantity({ quantity, setQuantity, id }) {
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
            setQuantity((prev) => ({
              ...prev,
              [id]: (prev[id] ?? 1) + 1,
            }));
          }}
        >
          <AddOutlinedIcon />
        </IconButton>
        {quantity}
        <IconButton
          onClick={() => {
            setQuantity((prev) => ({
              ...prev,
              [id]: Math.max(1, (prev[id] ?? 1) - 1),
            }));
          }}
        >
          <RemoveOutlinedIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
