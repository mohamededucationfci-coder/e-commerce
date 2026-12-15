// Context
import { RegisterAuth } from "../context/Register";

// Hook
import { useContext } from "react";

// Component
import TextFields from "../components/TextField";
import Buttons from "../components/Button";
import SEO from "../components/SEO";

// MUI
import Box from "@mui/material/Box";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";

// Icon
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import GoogleIcon from "@mui/icons-material/Google";
import PhoneEnabledOutlinedIcon from "@mui/icons-material/PhoneEnabledOutlined";
import NoEncryptionOutlinedIcon from "@mui/icons-material/NoEncryptionOutlined";

// Img
import BeautyImage from "../assets/images/Beauty.jpg";

// Route
import { Link } from "react-router-dom";
import { CircularProgress, Container } from "@mui/material";

// Style
import { inputsStyles } from "../styles/inputsStyle";
import { styleButton } from "../styles/ButtonStyle";

export default function Register() {
  const { handleRegister, dataForm, setDataForm, loadingRegister, errors } =
    useContext(RegisterAuth);

  const dataInputs = [
    {
      id: 1,
      type: "text",
      value: dataForm.name,
      label: "full name",
      icon: <Person2OutlinedIcon />,
      onChange: (event) => {
        setDataForm({ ...dataForm, name: event.target.value });
      },
      area: "name",
    },
    {
      id: 2,
      type: "tel",
      value: dataForm.phone,
      label: "phone number",
      icon: <PhoneEnabledOutlinedIcon />,
      onChange: (event) => {
        setDataForm({ ...dataForm, phone: event.target.value });
      },
      area: "phone",
    },
    {
      id: 3,
      type: "text",
      value: dataForm.email,
      label: "email address",
      icon: <EmailOutlinedIcon />,
      onChange: (event) => {
        setDataForm({ ...dataForm, email: event.target.value });
      },
      area: "email",
    },
    {
      id: 4,
      type: "password",
      value: dataForm.password,
      label: "password",
      icon: <NoEncryptionOutlinedIcon />,
      onChange: (event) => {
        setDataForm({ ...dataForm, password: event.target.value });
      },
      area: "password",
    },
    {
      id: 5,
      type: "password",
      value: dataForm.confirmPassword,
      label: "confirm password",
      icon: <NoEncryptionOutlinedIcon />,
      onChange: (event) => {
        setDataForm({ ...dataForm, confirmPassword: event.target.value });
      },
      area: "confirmPassword",
    },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "grid",
        placeItems: "center",
        textAlign: "center",
        backgroundImage:
          "linear-gradient(to right , #FFF1F8 , #FDE5F1 ,#FFF5FA)",
      }}
    >
      <SEO
        title="Create Account"
        description="Join bariq to shop beauty essentials, save favorites and track your orders."
      />
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2,1fr)",
            },
          }}
        >
          <Box
            sx={{
              display: {
                xs: "none",
                md: "grid",
              },
            }}
          >
            <CardMedia
              sx={{
                borderRadius: "24px 0px 0px 24px",
                height: "100%",
                objectFit: "cover",
              }}
              component="img"
              loading="lazy"
              alt="BeautyImage"
              image={BeautyImage}
            />
          </Box>

          <Box
            sx={{
              padding: {
                xs: "8px 20px",
                md: "14px 30px",
                lg: "16px 40px",
              },
              gap: {
                xs: "10px",
                sm: "12px",
                md: "14px",
                lg: "16px",
              },
              display: "grid",
              gridTemplateColumns: "1fr",
              background: "#FFFFFF",
              borderRadius: { xs: "24px", md: "0 24px 24px 0" },
              boxShadow: "0 4px 8px 0 rgba(140, 58, 113, 0.0627)",
            }}
          >
            <Box>
              <Typography
                variant="h1"
                sx={{
                  fontFamily: "Lora",
                  textTransform: "capitalize",
                  fontSize: {
                    xs: "28px",
                    sm: "32px",
                    md: "36px",
                    lg: "40px",
                  },
                  fontWeight: 700,
                }}
                gutterBottom
              >
                create your account
              </Typography>

              <Typography
                variant="body2"
                sx={{
                  color: "#696969",
                  fontFamily: "Inter",
                  textTransform: "capitalize",
                  fontSize: {
                    xs: "12px",
                    sm: "13px",
                    md: "14px",
                    lg: "15px",
                  },
                  fontWeight: 400,
                }}
                gutterBottom
              >
                join beauty girls and enjoy a personalized shopping experience.
              </Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "1fr",
                gap: { xs: "10px", sm: "12px", md: "14px", lg: "16px" },
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: { xs: "10px", sm: "12px", md: "14px", lg: "16px" },
                }}
              >
                <Box component="form" onSubmit={handleRegister}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "50% 50%",
                      gridTemplateAreas: {
                        xs: `"name name" "phone phone" "email email" "password password" "confirmPassword confirmPassword" "button button"`,
                        md: `"name phone" "email email" "password password" "confirmPassword confirmPassword" "button button"`,
                      },
                      gap: {
                        xs: "10px",
                        sm: "12px",
                        md: "14px",
                        lg: "16px",
                      },
                    }}
                  >
                    {dataInputs.map((dataInput) => {
                      return (
                        <Box
                          key={dataInput.id}
                          sx={{ gridArea: dataInput.area }}
                        >
                          <TextFields
                            sx={inputsStyles}
                            type={dataInput.type}
                            value={dataInput.value}
                            label={dataInput.label}
                            icon={dataInput.icon}
                            onChange={dataInput.onChange}
                          />

                          <Typography
                            variant="body1"
                            sx={{
                              color: "#FF1177",
                              fontSize: {
                                xs: "11px",
                                sm: "12px",
                                md: "13px",
                                lg: "13px",
                              },
                              fontWeight: 400,
                              textAlign: "start",
                            }}
                          >
                            {errors[dataInput.area]}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>

                  <Buttons
                    disabled={loadingRegister}
                    variant="contained"
                    sx={{
                      gridArea: "button",
                      ...styleButton,
                      fontSize: {
                        xs: "13px",
                        sm: "13px",
                        md: "14px",
                        lg: "14px",
                      },
                      fontWeight: 600,
                    }}
                    icon={
                      loadingRegister ? (
                        <CircularProgress />
                      ) : (
                        <PersonAddAlt1OutlinedIcon />
                      )
                    }
                    title="create account"
                    type="submit"
                  />
                </Box>

                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr auto 1fr",
                    alignItems: "center",
                    gap: {
                      xs: "10px",
                      sm: "12px",
                      md: "14px",
                      lg: "16px",
                    },
                  }}
                >
                  <Typography
                    variant="span"
                    sx={{ width: "100%", height: "1px", background: "#DADCE6" }}
                  />

                  <Typography
                    variant="span"
                    sx={{
                      color: "#8F8F8F",
                      fontFamily: "Inter",
                      textTransform: "capitalize",
                      fontSize: {
                        xs: "10px",
                        sm: "11px",
                        md: "12px",
                        lg: "12px",
                      },
                      fontWeight: 500,
                    }}
                  >
                    or sign up with
                  </Typography>

                  <Typography
                    variant="span"
                    sx={{ width: "100%", height: "1px", background: "#DADCE6" }}
                  />
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: { xs: "10px", sm: "12px", md: "14px", lg: "16px" },
                }}
              >
                <Buttons
                  variant="outlined"
                  sx={{
                    backgroundColor: "white !important",
                    border: "1px solid #DADCE6 !important",
                    borderRadius: "12px",
                    color: "black",
                    fontFamily: "Inter",
                    textTransform: "capitalize",
                    fontSize: {
                      xs: "12px",
                      sm: "13px",
                      md: "13px",
                      lg: "14px",
                    },
                    fontWeight: 600,
                  }}
                  icon={<GoogleIcon sx={{ color: "#FF0062" }} />}
                  title="continue with google"
                  type="button"
                />

                <Typography
                  variant="div"
                  sx={{
                    fontFamily: "Inter",
                    textTransform: "capitalize",
                    fontSize: {
                      xs: "12px",
                      sm: "13px",
                      md: "14px",
                      lg: "14px",
                    },
                    fontWeight: 400,
                  }}
                >
                  already have an account?{" "}
                  <Link
                    style={{
                      textDecoration: "none",
                      color: "#FF0062",
                      fontWeight: 600,
                    }}
                    to={"/login"}
                  >
                    login
                  </Link>
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
