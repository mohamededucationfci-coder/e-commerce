// Component
import { Box, Grid, Typography } from "@mui/material";
import Footer from "../components/Footer";
import Header from "../components/Header";

// React
import { Suspense } from "react";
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
        <Suspense
          fallback={
            <Box
              sx={{
                width: "100%",
                height: "60vh",
                display: "grid",
                placeItems: "center",
              }}
            >
              <Typography component={"span"} sx={{ color: "red" }}>
                Loading...
              </Typography>
            </Box>
          }
        >
          <main>
            <Outlet />
          </main>
        </Suspense>
      </Grid>
      <Grid size={12}>
        <Footer />
      </Grid>
    </Grid>
  );
}
