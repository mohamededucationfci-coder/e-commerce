// MUI
import { Box, Typography } from "@mui/material";

// Route
import { Link } from "react-router-dom";

// Icon
import ArrowRightAltOutlinedIcon from "@mui/icons-material/ArrowRightAltOutlined";

export default function SubCategoryCard({
  id,
  position,
  srcIMG,
  title,
  description,
}) {
  const isCategory = position === "category";

  return (
    <Box
      sx={{
        position: "relative",
        height: { xs: "100px", md: "120px" },
        backgroundImage: `url(${srcIMG})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        border: "1px solid #E9E9EE",
        borderRadius: "28px",
        overflow: "hidden",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          bottom: "8px",
          left: "8px",
          right: "8px",
          display: "flex",
          flexDirection: isCategory ? "column" : "row",
          alignItems: isCategory ? "flex-start" : "center",
          justifyContent: isCategory ? "flex-start" : "space-between",
          gap: isCategory ? "4px" : "8px",
          padding: "8px 16px",
          background: "#ffffff",
          borderRadius: "28px",
          textTransform: "capitalize",
        }}
      >
        <Typography
          component="h2"
          sx={{
            m: 0,
            fontFamily: "Inter",
            fontSize: {
              xs: "13px",
              sm: "14px",
              md: "15px",
              lg: "16px",
            },
            fontWeight: 600,
            lineHeight: "20px",
          }}
        >
          {title}
        </Typography>

        {isCategory ? (
          <Typography
            sx={{
              fontFamily: "Inter",
              fontSize: {
                xs: "12px",
                sm: "13px",
                md: "14px",
                lg: "15px",
              },
              lineHeight: "20px",
              color: "#8F8F8F",
            }}
          >
            {description}
          </Typography>
        ) : (
          <Box
            component={Link}
            to={`/home/${id}`}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontFamily: "Inter",
              fontSize: {
                xs: "13px",
                sm: "14px",
                md: "14px",
                lg: "15px",
              },
              fontWeight: 500,
              lineHeight: "20px",
              color: "#FF0757",
              textDecoration: "none",
            }}
          >
            Shop Now
            <ArrowRightAltOutlinedIcon fontSize="small" />
          </Box>
        )}
      </Box>
    </Box>
  );
}