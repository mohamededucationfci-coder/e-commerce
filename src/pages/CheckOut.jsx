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
import TextFields from "../components/textfield";
import OrderSummary from "../components/OrderSummary";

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
import responseOrder from "../services/order";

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
      const response = await responseOrder({
        id,
        contact,
        shippingAddress,
        deliveryMethod,
      });
      console.log(response);
      navigate(`/home/checkout/${id}/orderplaced`);
    } catch (error) {
      console.log("Order Error:", error.response?.data);
    }
  }

  return (
    <Box>
      <Container maxWidth="xl">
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
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, 1fr)",
            },
            gap: "30px",
            marginTop: "30px",
          }}
        >
          <Box>
            <Typography variant="h4" mb={3}>
              Contact Information
            </Typography>

            <Box sx={{ display: "grid", gap: "20px" }}>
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

            <Box sx={{ display: "grid", gap: "20px" }}>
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

            <FormControl component="fieldset">
              <RadioGroup
                name="delivery-method"
                value={deliveryMethod}
                onChange={(e) => setDeliveryMethod(e.target.value)}
              >
                <FormControlLabel
                  value="standard"
                  control={<Radio />}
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

          <Button type="button" onClick={handleOrder}>
            Place Order ✓
          </Button>
        </Box>

        <Box>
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
