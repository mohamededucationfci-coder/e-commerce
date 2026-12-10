import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function TextFields({
  sx,
  type,
  value,
  label,
  icon,
  eyeIcon,
  onChange,
  setType,
  setIcon,
  setTypeV1,
  setIconV1,
  setTypeV2,
  setIconV2,
}) {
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
          endAdornment: eyeIcon && (
            <InputAdornment
              position="start"
              onClick={() => {
                if (type === "password") {
                  setType("text");
                  setIcon(<VisibilityOff />);
                } else {
                  setType("password");
                  setIcon(<Visibility />);
                }
              }}
            >
              {eyeIcon}
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
