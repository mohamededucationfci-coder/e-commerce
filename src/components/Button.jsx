import Button from "@mui/material/Button";
import { Box } from "@mui/material";

export default function Buttons({
  disabled,
  variant,
  sx,
  icon,
  title,
  type,
  onClick,
}) {
  return (
    <Button
      disabled={disabled}
      variant={variant}
      type={type}
      onClick={onClick}
      sx={{ ...sx, "&.Mui-disabled": { opacity: 0.7 } }}
    >
      {icon && (
        <Box
          component="span"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            fontSize: 25,
            marginInlineEnd: title ? "5px" : 0,
            color: "inherit",
            "& svg": { fontSize: "inherit" },
            "& .MuiCircularProgress-root": {
              color: "inherit",
              width: `${25}px !important`,
              height: `${25}px !important`,
              animationDuration: "2s",
              animationTimingFunction: "ease-in-out",
            },
            "& .MuiCircularProgress-circle": {
              animationDuration: "2s",
              animationTimingFunction: "ease-in-out",
            },
          }}
        >
          {icon}
        </Box>
      )}
      {title}
    </Button>
  );
}
