// MUI
import { Box, Link } from "@mui/material";

// Icon
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { FaTiktok } from "react-icons/fa6";

const dataLinksSocial = [
  { id: 1, label: "Facebook", icon: <FacebookOutlinedIcon />, href: "#" },
  { id: 2, label: "Instagram", icon: <InstagramIcon />, href: "#" },
  { id: 3, label: "WhatsApp", icon: <WhatsAppIcon />, href: "#" },
  { id: 4, label: "TikTok", icon: <FaTiktok size={20} />, href: "#" },
];

export default function IconSocial() {
  const styleIcons = {
    display: "grid",
    placeContent: "center",
    width: "36px",
    height: "36px",
    borderRadius: "8px",
    background: "#1E1A22",
    color: "#F53083",
    transition: "background 0.2s, transform 0.2s",
    "&:hover": {
      background: "#2A2430",
      transform: "translateY(-2px)",
    },
  };
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: "10px",
        justifyContent: "flex-start",
      }}
    >
      {dataLinksSocial.map((dataLink) => (
        <Link
          key={dataLink.id}
          href={dataLink.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={dataLink.label}
          underline="none"
          sx={styleIcons}
        >
          {dataLink.icon}
        </Link>
      ))}
    </Box>
  );
}
