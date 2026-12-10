import { Box, Typography } from "@mui/material";

// Icon
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import CachedOutlinedIcon from "@mui/icons-material/CachedOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";

export default function Feature({ position, style }) {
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
    <Box
      sx={{
        ...style,
        borderRadius: "12px",
        padding:
          position === "cart" || position === "order"
            ? { xs: "6px", sm: "8px", lg: "10px" }
            : "",
      }}
    >
      {dataFeature.map((item) => {
        return (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr",
            }}
            key={item.id}
          >
            <Typography
              component={"div"}
              sx={{
                background:
                  position === "cart" || position === "order" ? "" : "#FDECF4",
                color: "#FF0062",
                width:
                  position === "cart" || position === "order" ? "" : "50px",
                height:
                  position === "cart" || position === "order" ? "" : "50px",
                display: "grid",
                placeItems: "center",
                borderRadius: "16px",
                fontSize:
                  position === "cart" || position === "order"
                    ? undefined
                    : {
                        xs: "12px",
                        sm: "13px",
                        md: "14px",
                        lg: "15px",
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
