// Image
import cartImg from "../assets/images/cartImg.png";

// MUI
import {
  Box,
  Button,
  Container,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Typography,
} from "@mui/material";

// Component
import CategoryBanner from "../components/CategoryBanner";
import TextFields from "../components/TextField";
import OrderSummary from "../components/OrderSummary";
import SEO from "../components/SEO";

// Context
import { CheckOut } from "../context/CheckOut";

// Hook
import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Icon
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import PhoneEnabledOutlinedIcon from "@mui/icons-material/PhoneEnabledOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";
import AssuredWorkloadOutlinedIcon from "@mui/icons-material/AssuredWorkloadOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";

// Style
import { inputsStyles } from "../styles/inputsStyle";

// Service
import { responseAddOrder } from "../services/order";
import toast from "react-hot-toast";

export default function CheckOuts() {
  const { orderSummary } = useContext(CheckOut);
  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  // Shipping Address
  const [shippingAddress, setShippingAddress] = useState({
    country: "",
    governorate: "",
    city: "",
    addressLine: "",
  });

  // Delivery Method
  const [deliveryMethod, setDeliveryMethod] = useState("standard");

  // Contact Data
  const dataContact = [
    {
      id: 1,
      type: "text",
      value: contact.fullName,
      label: "Full Name",
      icon: <Person2OutlinedIcon />,
      onChange: (event) => {
        setContact({ ...contact, fullName: event.target.value });
      },
    },
    {
      id: 2,
      type: "tel",
      value: contact.phone,
      label: "Phone Number",
      icon: <PhoneEnabledOutlinedIcon />,
      onChange: (event) => {
        setContact({ ...contact, phone: event.target.value });
      },
    },
    {
      id: 3,
      type: "email",
      value: contact.email,
      label: "Email Address",
      icon: <EmailOutlinedIcon />,
      onChange: (event) => {
        setContact({ ...contact, email: event.target.value });
      },
    },
  ];

  const dataAddress = [
    {
      id: 1,
      type: "text",
      value: shippingAddress.country,
      label: "Country",
      icon: <FlagOutlinedIcon />,
      onChange: (event) => {
        setShippingAddress({
          ...shippingAddress,
          country: event.target.value,
        });
      },
    },
    {
      id: 2,
      type: "text",
      value: shippingAddress.governorate,
      label: "Governorate",
      icon: <AssuredWorkloadOutlinedIcon />,
      onChange: (event) => {
        setShippingAddress({
          ...shippingAddress,
          governorate: event.target.value,
        });
      },
    },
    {
      id: 3,
      type: "text",
      value: shippingAddress.city,
      label: "City",
      icon: <HomeOutlinedIcon />,
      onChange: (event) => {
        setShippingAddress({
          ...shippingAddress,
          city: event.target.value,
        });
      },
    },
    {
      id: 4,
      type: "text",
      value: shippingAddress.addressLine,
      label: "Address Line",
      icon: <HomeOutlinedIcon />,
      onChange: (event) => {
        setShippingAddress({
          ...shippingAddress,
          addressLine: event.target.value,
        });
      },
    },
  ];

  async function handleOrder() {
    try {
      const response = await responseAddOrder({
        id,
        contact,
        shippingAddress,
        deliveryMethod,
      });
      toast.success("Purchase completed successfully");
      navigate(`/home/checkout/${id}/orderplaced`);
    } catch (error) {
      console.log("Order Error:", error.response?.data);
    }
  }

  return (
    <Box>
      <SEO
        title="Checkout"
        description="Enter your delivery details and complete your bariq order."
      />
      <Container
        maxWidth="xl"
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1fr) 320px",
            lg: "minmax(0, 1fr) 360px",
          },
          columnGap: { md: "28px" },
          rowGap: { xs: "16px", md: "24px" },
          alignItems: "start",
          paddingBottom: "32px",
          "& > :first-child": { gridColumn: "1 / -1" },
        }}
      >
        <CategoryBanner
          srcIMG={cartImg}
          title="Shopping Cart"
          description="Review your items, apply a promo code, and proceed to checkout."
        />

        <Box
          component="form"
          onSubmit={(e) => e.preventDefault()}
          sx={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "16px",
            alignItems: "start",
            boxSizing: "border-box",
            minWidth: 0,
            background: "#fff",
            border: "1px solid #ECECEC",
            borderRadius: "16px",
            padding: { xs: "12px", sm: "20px" },
            // كل سكشن (Contact / Shipping / Delivery) يبقى كارت
            "& > div": {
              boxSizing: "border-box",
              minWidth: 0,
              background: "#fff",
              border: "1px solid #ECECEC",
              borderRadius: "12px",
              padding: { xs: "12px", sm: "16px" },
            },
            // عناوين السكاشن
            "& .MuiTypography-h4": {
              fontFamily: "'Lora', Georgia, serif",
              fontWeight: 700,
              fontSize: { xs: "17px", sm: "19px" },
              marginBottom: "16px",
            },
          }}
        >
          <Box>
            <Typography variant="h4" mb={3}>
              Contact Information
            </Typography>

            <Box
              sx={{
                display: "grid",
                gap: "16px",
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm: "repeat(3, minmax(0, 1fr))",
                  md: "repeat(2, minmax(0, 1fr))",
                  lg: "repeat(3, minmax(0, 1fr))",
                },
              }}
            >
              {dataContact.map((info) => (
                <TextFields
                  sx={inputsStyles}
                  key={info.id}
                  type={info.type}
                  value={info.value}
                  label={info.label}
                  icon={info.icon}
                  onChange={info.onChange}
                />
              ))}
            </Box>
          </Box>

          <Box>
            <Typography variant="h4" mb={3}>
              Shipping Address
            </Typography>

            <Box
              sx={{
                display: "grid",
                gap: "16px",
                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
              }}
            >
              {dataAddress.map((info) => (
                <TextFields
                  sx={inputsStyles}
                  key={info.id}
                  type={info.type}
                  value={info.value}
                  label={info.label}
                  icon={info.icon}
                  onChange={info.onChange}
                />
              ))}
            </Box>
          </Box>

          <Box>
            <Typography variant="h4" mb={3}>
              Delivery Method
            </Typography>

            <FormControl component="fieldset" sx={{ width: "100%" }}>
              <RadioGroup
                name="delivery-method"
                value={deliveryMethod}
                onChange={(e) => setDeliveryMethod(e.target.value)}
                sx={{ gap: "10px", width: "100%" }}
              >
                <FormControlLabel
                  value="standard"
                  control={<Radio />}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    margin: 0,
                    width: "100%",
                    boxSizing: "border-box",
                    padding: { xs: "6px 8px", sm: "8px 16px 8px 8px" },
                    border: "1px solid #E5E5E5",
                    borderRadius: "10px",
                    background: "#fff",
                    fontFamily: "'Inter', Arial, sans-serif",
                    transition: "all .2s",
                    "&:has(.Mui-checked)": {
                      borderColor: "rgba(255, 0, 89, 1)",
                      background: "rgba(255, 0, 89, 0.04)",
                    },
                    "& .MuiRadio-root": { color: "#9E9E9E" },
                    "& .MuiRadio-root.Mui-checked": {
                      color: "rgba(255, 0, 89, 1)",
                    },
                    "& .MuiFormControlLabel-label": {
                      flex: 1,
                      minWidth: 0,
                      display: "grid",
                      gridTemplateColumns: "auto minmax(0, 1fr) auto",
                      alignItems: "center",
                      columnGap: { xs: "12px", sm: "24px" },
                      fontFamily: "inherit",
                    },
                    "& .MuiFormControlLabel-label > div:nth-of-type(1) svg": {
                      display: "block",
                      color: "#555",
                      fontSize: { xs: "26px", sm: "32px" },
                    },
                    "& h5": {
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: { xs: "13px", sm: "14px" },
                    },
                    "& p": {
                      margin: 0,
                      fontFamily: "inherit",
                      color: "#555",
                      fontSize: { xs: "11px", sm: "12px" },
                    },
                    "& .MuiFormControlLabel-label > div:nth-of-type(3)": {
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      fontSize: { xs: "13px", sm: "14px" },
                    },
                  }}
                  label={
                    <>
                      <Box>
                        <LocalShippingOutlinedIcon />
                      </Box>
                      <Box>
                        <Typography variant="h5">Standard Delivery</Typography>
                        <Typography variant="body1">
                          Within 2 – 4 business days
                        </Typography>
                      </Box>
                      <Box>EGP 60</Box>
                    </>
                  }
                />
                <FormControlLabel
                  value="express"
                  control={<Radio />}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    margin: 0,
                    width: "100%",
                    boxSizing: "border-box",
                    padding: { xs: "6px 8px", sm: "8px 16px 8px 8px" },
                    border: "1px solid #E5E5E5",
                    borderRadius: "10px",
                    background: "#fff",
                    fontFamily: "'Inter', Arial, sans-serif",
                    transition: "all .2s",
                    "&:has(.Mui-checked)": {
                      borderColor: "rgba(255, 0, 89, 1)",
                      background: "rgba(255, 0, 89, 0.04)",
                    },
                    "& .MuiRadio-root": { color: "#9E9E9E" },
                    "& .MuiRadio-root.Mui-checked": {
                      color: "rgba(255, 0, 89, 1)",
                    },
                    "& .MuiFormControlLabel-label": {
                      flex: 1,
                      minWidth: 0,
                      display: "grid",
                      gridTemplateColumns: "auto minmax(0, 1fr) auto",
                      alignItems: "center",
                      columnGap: { xs: "12px", sm: "24px" },
                      fontFamily: "inherit",
                    },
                    "& .MuiFormControlLabel-label > div:nth-of-type(1) svg": {
                      display: "block",
                      color: "#555",
                      fontSize: { xs: "26px", sm: "32px" },
                    },
                    "& h5": {
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: { xs: "13px", sm: "14px" },
                    },
                    "& p": {
                      margin: 0,
                      fontFamily: "inherit",
                      color: "#555",
                      fontSize: { xs: "11px", sm: "12px" },
                    },
                    "& .MuiFormControlLabel-label > div:nth-of-type(3)": {
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      fontSize: { xs: "13px", sm: "14px" },
                    },
                  }}
                  label={
                    <>
                      <Box>
                        <LocalShippingOutlinedIcon />
                      </Box>
                      <Box>
                        <Typography variant="h5">Express Delivery</Typography>
                        <Typography variant="body1">
                          Within 24 – 48 hours
                        </Typography>
                      </Box>
                      <Box>EGP 120</Box>
                    </>
                  }
                />
              </RadioGroup>
            </FormControl>
          </Box>

          <Button
            type="button"
            onClick={handleOrder}
            sx={{
              justifySelf: { xs: "stretch", sm: "end" },
              minWidth: { sm: "220px" },
              height: "48px",
              textTransform: "none",
              fontFamily: "'Lora', Georgia, serif",
              fontWeight: 700,
              fontSize: "16px",
              color: "#fff",
              borderRadius: "10px",
              background: "linear-gradient(180deg, #ff2d78 0%, #ff0059 100%)",
              "&:hover": {
                background: "linear-gradient(180deg, #ff0059 0%, #d90049 100%)",
              },
            }}
          >
            Place Order ✓
          </Button>
        </Box>

        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            position: { md: "sticky" },
            top: { md: "24px" },
          }}
        >
          <OrderSummary
            numItems={orderSummary.data.summary.itemsCount}
            Subtotal={orderSummary.data.summary.subtotal}
            Shipping={orderSummary.data.summary.shipping}
            Discount={0}
            Total={orderSummary.data.summary.total}
          />
        </Box>
      </Container>
    </Box>
  );
}
