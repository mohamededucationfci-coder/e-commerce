import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#d91d61",
      dark: "#a90f48",
      light: "#fbe7ef",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#3f3142",
    },
    background: {
      default: "#fbfafc",
      paper: "#ffffff",
    },
    text: {
      primary: "#241e26",
      secondary: "#746b76",
    },
    divider: "#ece7ed",
  },
  typography: {
    fontFamily: "Inter, Arial, sans-serif",
    h1: { fontFamily: "Lora, Georgia, serif", fontWeight: 700, letterSpacing: "-0.03em" },
    h2: { fontFamily: "Lora, Georgia, serif", fontWeight: 700, letterSpacing: "-0.02em" },
    h3: { fontFamily: "Lora, Georgia, serif", fontWeight: 700, letterSpacing: "-0.01em" },
    h4: { fontFamily: "Lora, Georgia, serif", fontWeight: 700 },
    h5: { fontFamily: "Inter, Arial, sans-serif", fontWeight: 700 },
    h6: { fontFamily: "Inter, Arial, sans-serif", fontWeight: 700 },
    button: { fontWeight: 700, letterSpacing: "0.02em" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: "#fbfafc" },
        "::-webkit-scrollbar": { width: "10px", height: "10px" },
        "::-webkit-scrollbar-thumb": { background: "#d8cfd8", borderRadius: "10px", border: "3px solid #fbfafc" },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          minHeight: 44,
          boxShadow: "none",
          textTransform: "none",
          transition: "transform 180ms ease, box-shadow 180ms ease, background-color 180ms ease",
          "&:hover": { boxShadow: "0 8px 20px rgba(217,29,97,0.16)", transform: "translateY(-1px)" },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: { transition: "background-color 180ms ease, transform 180ms ease", "&:hover": { transform: "translateY(-1px)" } },
      },
    },
    MuiCard: {
      styleOverrides: { root: { borderRadius: 16 } },
    },
    MuiTextField: {
      defaultProps: { size: "medium" },
    },
  },
});

export default theme;
