// MUI
import { Box, CardMedia, Container, Typography } from "@mui/material";

// Component
import SEO from "../components/SEO";
import Feature from "../components/Feature";
import Buttons from "../components/Button";
import { Link } from "react-router-dom";

// Style
import { styleButton } from "../styles/ButtonStyle";

// Icon
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";

// Image
import BeautyImage from "../assets/images/Beauty.jpg";

export default function Landing() {
  const styleFeature = {
    display: "grid",
    justifyItems: "center",
    gridTemplateColumns: {
      xs: "1fr 1fr",
      md: "repeat(4,1fr)",
    },
  };

  return (
    <Box
      sx={{
        backgroundImage:
          "linear-gradient(to right , #FFFCFE , #FFF5FA ,#FACBDF)",
        height: "100vh",
        display: "grid",
        placeItems: "center",
      }}
    >
      <SEO
        title="Beauty Made Simple"
        description="Discover makeup, skincare and beauty essentials at bariq. Shop your favorite brands with fast delivery across Egypt."
        path="/"
      />
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gap: "20px",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,1fr)",
            },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr",
              alignContent: "center",
              gap: { xs: "15px", md: "20px", lg: "20px" },
            }}
          >
            <Typography
              variant="body1"
              sx={{
                textTransform: "uppercase",
                color: "#FF0062",
                fontFamily: "Inter",
                fontWeight: 700,
                fontSize: {
                  xs: "13px",
                  sm: "14px",
                  md: "16px",
                  lg: "19px",
                },
              }}
            >
              welcome to bariq
            </Typography>

            <Box>
              <Typography
                variant="h1"
                sx={{
                  textTransform: "capitalize",
                  fontFamily: "Lora",
                  fontWeight: 700,
                  fontSize: {
                    xs: "30px",
                    sm: "34px",
                    md: "38px",
                    lg: "42px",
                  },
                }}
              >
                discover your beauty
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  fontFamily: "Inter",
                  fontWeight: 400,
                  fontSize: {
                    xs: "14px",
                    sm: "15px",
                    md: "16px",
                    lg: "17px",
                  },
                }}
              >
                Your one-stop shop for makeup, skincare, fragrances, and all
                your beauty essentials.
              </Typography>
            </Box>

            <Feature style={styleFeature} />

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(2,1fr)",
                gap: { xs: "10px", md: "15px", lg: "20px" },
              }}
            >
              <Link to={`/login`}>
                <Buttons
                  disabled={false}
                  variant="contained"
                  sx={styleButton}
                  icon={<Person2OutlinedIcon />}
                  title="login"
                  type="button"
                />
              </Link>

              <Link to={`/register`}>
                <Buttons
                  disabled={false}
                  variant="contained"
                  sx={styleButton}
                  icon={<PersonAddAlt1OutlinedIcon />}
                  title="register"
                  type="button"
                />
              </Link>
            </Box>
          </Box>

          <Box
            sx={{
              display: {
                xs: "none",
                sm: "block",
              },
            }}
          >
            {" "}
            <CardMedia
              sx={{
                borderRadius: "0px 24px 24px 0px",
                height: "100%",
                objectFit: "cover",
              }}
              component="img"
              loading="lazy"
              alt="Beauty image"
              image={BeautyImage}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
