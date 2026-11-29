// MUI
import { Box, Link } from "@mui/material";

// Icon
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import HeadsetMicOutlinedIcon from "@mui/icons-material/HeadsetMicOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

const dataContact = [
  {
    id: 1,
    icon: <HeadsetMicOutlinedIcon />,
    href: "tel:+201124931485",
    title: "+20 1124931485",
  },
  {
    id: 2,
    icon: <EmailOutlinedIcon />,
    href: "mailto:support@gmail.com",
    title: "support@gmail.com",
  },
  {
    id: 3,
    icon: <PlaceOutlinedIcon />,
    href: "mailto:support@gmail.com",
    title: "Sharqia, Minya Alqmh",
  },
  {
    id: 4,
    icon: <AccessTimeOutlinedIcon />,
    href: "mailto:support@gmail.com",
    title: "Everyday from 9:00 AM – 11:00 PM",
  },
];

export default function CustomerService({ sx }) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "10px 24px",
      }}
    >
      {dataContact.map((item) => (
        <Box
          key={item.id}
          sx={{
            ...sx,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "background 0.2s, transform 0.2s",
            "&:hover": {
              transform: "translateY(-2px)",
            },
          }}
        >
          <Box
            component="span"
            sx={{ display: "grid", placeContent: "center", color: "#F53083" }}
          >
            {item.icon}
          </Box>

          <Link
            href={item.href}
            sx={{ color: "white", textDecoration: "none" }}
          >
            {item.title}
          </Link>
        </Box>
      ))}
    </Box>
  );
}
