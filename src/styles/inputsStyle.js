export const inputsStyles = {
  "& .MuiInputLabel-root": {
    color: "#382023",
    textTransform: "capitalize",
    fontFamily: "Inter",
    fontSize: {
      xs: "11px",
      sm: "12px",
      md: "13px",
      lg: "14px",
      xl: "14px",
    },
    fontWeight: 500,
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#FF1177",
    textTransform: "capitalize",
    fontWeight: 600,
  },

  "& .MuiInputAdornment-root": {
    color: "#202638",
  },

  "& .MuiOutlinedInput-root.Mui-focused .MuiInputAdornment-root": {
    color: "#FF1177",
  },

  "& .MuiOutlinedInput-root": {
    height: {
      xs: "42px",
      sm: "43px",
      md: "44px",
      lg: "45px",
      xl: "46px",
    },
    borderRadius: "12px",
    backgroundColor: "#FFFFFF",

    "& input": {
      fontFamily: "Inter",
      fontSize: {
        xs: "12px",
        sm: "12px",
        md: "13px",
        lg: "14px",
        xl: "14px",
      },
      fontWeight: 400,
      color: "#202638",
    },

    "& fieldset": {
      borderColor: "#DADCE6",
    },

    "&:hover fieldset": {
      borderColor: "#FF1177",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#FF1177",
    },

    "&.Mui-error fieldset": {
      borderColor: "#d32f2f",
    },

    "& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus":
      {
        WebkitBoxShadow: "0 0 0 100px #FFFFFF inset",
        WebkitTextFillColor: "#202638",
        caretColor: "#202638",
        borderRadius: "inherit",
      },
  },
};
