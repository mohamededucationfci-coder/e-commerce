// MUI
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

// Components
import SEO from "../components/SEO";

const ACCENT = "#FF0062";
const ACCENT_DARK = "#D90052";

export default function NotFound() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 1.5,
        p: 3,
        textAlign: "center",
        direction: "ltr",
        bgcolor: "#f8fafc",
      }}
    >
      <SEO
        title="Page Not Found"
        description="The page you are looking for does not exist. Go back to bariq and keep shopping."
      />
      <Typography
        component="h1"
        sx={{
          fontSize: "clamp(4rem, 16vw, 7rem)",
          fontWeight: 800,
          lineHeight: 1,
          letterSpacing: "-2px",
          background: `linear-gradient(135deg, ${ACCENT}, #FF6B9A)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        }}
      >
        404
      </Typography>

      <Typography variant="h5" component="h2" fontWeight={700} color="#0f172a">
        Page not found
      </Typography>

      <Typography
        color="#64748b"
        sx={{ maxWidth: 360, lineHeight: 1.7, mb: 1.5 }}
      >
        The link may be broken or the page may have been moved. Head back home
        and continue from there.
      </Typography>

      <Button
        component={Link}
        to="/home"
        variant="contained"
        sx={{
          px: 4,
          py: 1.5,
          borderRadius: "20px",
          bgcolor: ACCENT,
          fontWeight: 600,
          textTransform: "none",
          boxShadow: "none",
          "&:hover": {
            bgcolor: ACCENT_DARK,
            transform: "translateY(-2px)",
            boxShadow: "0 8px 20px rgba(255, 0, 98, 0.3)",
          },
        }}
      >
        Back to Home
      </Button>
    </Box>
  );
}
