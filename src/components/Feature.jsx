import { Box, Typography } from "@mui/material";

// Icon
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import CachedOutlinedIcon from "@mui/icons-material/CachedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

export default function Feature({ style }) {
  const dataFeature = [
    {
      id: 1,
      icon: <LocalShippingOutlinedIcon />,
      title: (
        <>
          Fast
          <br />
          Delivery
        </>
      ),
    },
    {
      id: 2,
      icon: <SecurityOutlinedIcon />,
      title: (
        <>
          Secure
          <br />
          Payment
        </>
      ),
    },
    {
      id: 3,
      icon: <CachedOutlinedIcon />,
      title: (
        <>
          Easy <br />
          Returns
        </>
      ),
    },
    {
      id: 4,
      icon: <SupportAgentOutlinedIcon />,
      title: (
        <>
          24/7 <br />
          Support
        </>
      ),
    },
  ];
  return (
    <Box sx={{ ...style, background: "rgba(252, 235, 245, 1)", borderRadius:"12px" }}>
      {dataFeature.map((item) => {
        return (
          <Box
            sx={{ display: "grid", gridTemplateColumns: "1fr" }}
            key={item.id}
          >
            <Typography
              component={"div"}
              sx={{
                background: "#FDECF4",
                color: "#FF0062",
                width: "30px",
                height: "30px",
                display: "grid",
                placeItems: "center",
                borderRadius: "16px",
                fontSize: {
                  xs: "14px",
                  sm: "15px",
                  md: "16px",
                  lg: "17px",
                },
                padding: {
                  xs: "8px",
                },
              }}
            >
              {item.icon}
            </Typography>
            <Typography variant="body1">{item.title}</Typography>
          </Box>
        );
      })}
    </Box>
  );
}
