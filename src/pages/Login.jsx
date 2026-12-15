// Context
import { LoginAuth } from "../context/Login";

// State
import { useContext, useState } from "react";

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
import NoEncryptionOutlinedIcon from "@mui/icons-material/NoEncryptionOutlined";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import GoogleIcon from "@mui/icons-material/Google";
import CircularProgress from "@mui/material/CircularProgress";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

// Img
import BeautyImage from "../assets/images/Beauty.jpg";

// Route
import { Link } from "react-router-dom";
import { Container } from "@mui/material";

// Style
import { inputsStyles } from "../styles/inputsStyle";
import { styleButton } from "../styles/ButtonStyle";

export default function Login() {
  const { handleLogin, dataForm, setDataForm, loadingLogin } =
    useContext(LoginAuth);
  const [typeInputPassword, setTypeInputPassword] = useState("password");
  const [iconInputPassword, setIconInputPassword] = useState(<VisibilityOff />);
  const dataInputs = [
    {
      id: 1,
      type: "email",
      value: dataForm.email,
      label: "email address",
      icon: <EmailOutlinedIcon />,
      eyeIcon: undefined,
      onChange: (event) => {
        setDataForm({ ...dataForm, email: event.target.value });
      },
    },
    {
      id: 2,
      type: typeInputPassword,
      value: dataForm.password,
      label: "password",
      icon: <NoEncryptionOutlinedIcon />,
      eyeIcon: iconInputPassword,
      onChange: (event) => {
        setDataForm({ ...dataForm, password: event.target.value });
      },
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
        title="Login"
        description="Log in to your bariq account to track orders and save your favorites."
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
              alt="green iguana"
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
                welcome back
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
                Login to your account and continue shopping for your favorite
                beauty products.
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
                <Box
                  component="form"
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr",
                    gap: {
                      xs: "10px",
                      sm: "12px",
                      md: "14px",
                      lg: "16px",
                    },
                  }}
                  onSubmit={handleLogin}
                >
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      gap: { xs: "10px", sm: "12px", md: "14px", lg: "16px" },
                    }}
                  >
                    {dataInputs.map((dataInput) => {
                      return (
                        <TextFields
                          sx={inputsStyles}
                          key={dataInput.id}
                          type={dataInput.type}
                          value={dataInput.value}
                          label={dataInput.label}
                          icon={dataInput.icon}
                          eyeIcon={dataInput.eyeIcon}
                          onChange={dataInput.onChange}
                          setType={setTypeInputPassword}
                          setIcon={setIconInputPassword}
                        />
                      );
                    })}
                  </Box>

                  <Buttons
                    disabled={loadingLogin}
                    variant="contained"
                    sx={{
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
                      loadingLogin ? (
                        <CircularProgress />
                      ) : (
                        <Person2OutlinedIcon />
                      )
                    }
                    title="login"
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
                    or continue with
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
                    border: "1px solid #DADCE6",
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
                  don’t have an account?{" "}
                  <Link
                    style={{
                      textDecoration: "none",
                      color: "#FF0062",
                      fontWeight: 600,
                    }}
                    to={"/register"}
                  >
                    create account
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
