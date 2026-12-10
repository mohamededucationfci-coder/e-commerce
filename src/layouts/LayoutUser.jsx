// Component
import { Grid } from "@mui/material";
import Footer from "../components/Footer";
import Header from "../components/Header";

import { Outlet } from "react-router-dom";
export default function LayoutUser() {
  return (
    <Grid container>
      <Grid size={12}>
        <Header />
      </Grid>
      <Grid
        size={12}
        sx={{
          paddingBlock: "16px",
          minHeight: "60vh",
          background: "#FCF9FE",
        }}
      >
        <main>
          <Outlet />
        </main>
      </Grid>
      <Grid size={12}>
        <Footer />
      </Grid>
    </Grid>
  );
}
