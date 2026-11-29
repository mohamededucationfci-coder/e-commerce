// MUI
import Grid from "@mui/material/Grid";
import { Box, Container, Typography } from "@mui/material";
import { Link } from "@mui/material";

// Components
import NavBar from "./NavBar";
import IconSocial from "./FooterIcon";
import CustomerService from "./CustomerService";
import BrandLogo from "./BrandLogo";

// Icon
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";

export default function Footer() {
  const date = new Date();

  const dataDeveloper = [
    { id: 1, name: "Mohamed Shehta", phone: "01124931485" },
    { id: 2, name: "eman nabil", phone: "01023712541" },
    { id: 3, name: "aya mostafa", phone: "01008907962" },
    { id: 4, name: "hoda mostafa", phone: "01008907962" },
    { id: 4, name: "rawan mostafa", phone: "01008907962" },
  ];

  const columnSize = { xs: 12, sm: 6, md: 4, lg: 3 };
  const styleTitle = {
    color: "#FF2D87",
    fontWeight: "bold",
    fontSize: {
      xs: "15px",
      sm: "18px",
      md: "22px",
      lg: "24px",
    },
  };
  const styleBox = {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: {
      xs: "16px",
      sm: "18px",
      md: "20px",
      lg: "24px",
    },
  };
  const styleContent = {
    color: "#E9E2EC",
    fontFamily: "Inter",
    fontSize: { xs: "12px", sm: "14px", md: "14px", lg: "15px" },
  };
  return (
    <Box
      component="footer"
      sx={{
        textTransform: "capitalize",

        background: "#150F18",
      }}
    >
      <Container maxWidth={"lg"}>
        <Grid
          container
          spacing={6}
          sx={{
            paddingBlock: { xs: "30px", sm: "35px", md: "40px", lg: "45px" },
          }}
        >
          <Grid item size={columnSize}>
            <Box sx={styleBox}>
              <BrandLogo
                variant="h4"
                sx={{
                  fontWeight: "bold",
                  color: "#FF2D87",
                  fontSize: { xs: "26px", sm: "28px", md: "30px", lg: "32px" },
                }}
              />
              <Typography variant="body1" sx={styleContent}>
                Your beauty destination for makeup, skincare, fragrances, and
                more.
              </Typography>
              <IconSocial />
              <Typography variant="body1" sx={styleContent}>
                © {date.getFullYear()} Beauty Girls. All Rights Reserved.
              </Typography>
            </Box>
          </Grid>
          <Grid size={columnSize}>
            <Box sx={styleBox}>
              <Typography variant="h3" sx={styleTitle}>
                shop
              </Typography>
              <NavBar
                sx={{
                  ...styleContent,
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  listStyle: "none",
                  padding: "0",
                  margin: "0",
                  gap: "10px 24px",
                }}
                colorLink="#E9E2EC"
              />
            </Box>
          </Grid>
          <Grid size={columnSize}>
            <Box sx={styleBox}>
              <Typography variant="h3" sx={styleTitle}>
                customer service
              </Typography>
              <CustomerService sx={styleContent} />
            </Box>
          </Grid>
          <Grid size={columnSize}>
            <Box sx={styleBox}>
              <Typography variant="h3" sx={styleTitle}>
                Made with love
              </Typography>
              <Box
                sx={{
                  ...styleContent,
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "6px",
                }}
              >
                {dataDeveloper.map((person) => {
                  return (
                    <Box
                      sx={{
                        background: "#150F18",
                        maxWidth: "250px",
                        borderRadius: "12px",
                        border: "1px solid #2E2433",
                        padding: "8px 12px",
                        display: "grid",
                        gridTemplateColumns: "auto 1fr",
                        alignItems: "center",
                        gap: "5px",
                        transition: "background 0.2s, transform 0.2s",
                        "&:hover": {
                          background: "#2A2430",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      <FiberManualRecordIcon
                        sx={{ fontSize: 12, color: "#25d366" }}
                      />{" "}
                      <Link
                        key={person.id}
                        href={`https://wa.me/2${person.phone}`}
                        sx={{
                          ...styleContent,
                          color: "white",
                          textDecoration: "none",
                        }}
                      >
                        {person.name}
                      </Link>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
