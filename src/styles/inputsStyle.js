export const inputsStyles = {
  "& .MuiInputLabel-root": {
    color: "#382023",
    textTransform: "capitalize",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#FF1177",
    textTransform: "capitalize",
  },

  "& .MuiInputAdornment-root": {
    color: "#202638",
  },
  "& .MuiOutlinedInput-root.Mui-focused .MuiInputAdornment-root": {
    color: "#FF1177",
  },

  "& .MuiOutlinedInput-root": {
    height: "45px",
    borderRadius: "12px",
    backgroundColor: "#FFFFFF",
    "& fieldset": { borderColor: "#DADCE6" },
    "&:hover fieldset": { borderColor: "#FF1177" },
    "&.Mui-focused fieldset": { borderColor: "#FF1177" },
    "&.Mui-error fieldset": { borderColor: "#d32f2f" },

    "& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus":
      {
        WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
        WebkitTextFillColor: "#202638",
        caretColor: "#202638",
        borderRadius: "inherit",
      },
  },
};
