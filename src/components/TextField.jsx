import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";

export default function TextFields({ sx, type, value, label, icon, onChange }) {
  return (
    <TextField
      required
      type={type}
      label={label}
      value={value}
      variant="outlined"
      sx={sx}
      onChange={onChange}
      fullWidth
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">{icon}</InputAdornment>
          ),
        },
      }}
    />
  );
}
