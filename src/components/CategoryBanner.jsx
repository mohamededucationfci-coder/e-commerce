// MUI
import { Box, Typography } from "@mui/material";

// Icon
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { Link } from "react-router-dom";

export default function CategoryBanner({
  category,
  srcIMG,
  title,
  description,
}) {
  return (
    <Box
      sx={{
        textTransform: "capitalize",
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2,auto)" },
        justifyContent: "space-between",
        gap: "24px 150px",
        alignItems: "center",
      }}
    >
      <Box sx={{ display: "grid", gridTemplateColumns: "1fr", gap: "5px" }}>
        {category ? (
          <Typography
            variant="body1"
            sx={{
              display: "flex",
              alignItems: "center",
              fontFamily: "Inter",
              gap: "5px",
              color: "#FF0054",
              fontSize: { xs: "13px" },
            }}
          >
            <Link
              style={{ color: "#FF0054", textDecoration: "none" }}
              to={"/home"}
            >
              home
            </Link>{" "}
            <ArrowForwardIosIcon sx={{ fontSize: 12 }} />
            {title}
          </Typography>
        ) : (
          <></>
        )}
        <Typography
          variant="h1"
          sx={{
            fontSize: "36px",
            fontWeight: 600,
            fontFamily: "Lora",
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "#8F8F8F",
            fontFamily: "Inter",
            fontSize: { xs: "14px" },
          }}
        >
          {description}
        </Typography>
      </Box>
      <Box
        component="img"
        loading="lazy"
        sx={{
          height: { xs: "90px", sm: "100%" },
          width: { xs: "100%", sm: "300px", md: "500px", lg: "550px" },
        }}
        src={srcIMG}
        alt={title}
      />
    </Box>
  );
}
