import { Outlet, Link } from "react-router-dom";
import { Box, Container, Stack, Typography, Button } from "@mui/material";
import AdminSidebar from "./AdminSidebar.jsx";
import ToastHost from "../common/ToastHost.jsx";
import { useAuthStore } from "../../store/useAuthStore.js";
import { LOGOS } from "../../data/brand.js";

export default function AdminLayout() {
  const logout = useAuthStore((s) => s.logout);

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Box sx={{ borderBottom: "1px solid", borderColor: "divider", bgcolor: "background.paper" }}>
        <Container maxWidth="lg">
          <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", py: { xs: 1.25, md: 2 }, gap: 1 }}>
            <Stack component={Link} to="/admin" direction="row" spacing={1.25} sx={{ alignItems: "center", minWidth: 0 }}>
              <Box
                component="img"
                src={LOGOS.emblema}
                alt=""
                sx={{ width: { xs: 36, md: 40 }, height: { xs: 36, md: 40 }, borderRadius: "50%", display: "block", flexShrink: 0 }}
              />
              <Typography variant="subtitle1" noWrap sx={{ fontWeight: 600 }}>
                <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                  Artes e Sabores —{" "}
                </Box>
                Painel
              </Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{ flexShrink: 0 }}>
              <Button size="small" component={Link} to="/" sx={{ display: { xs: "inline-flex", md: "none" } }}>
                Ver loja
              </Button>
              <Button size="small" onClick={logout}>
                Sair
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Container
        maxWidth="lg"
        sx={{ flex: 1, display: "flex", flexDirection: { xs: "column", md: "row" } }}
      >
        <AdminSidebar />
        <Box sx={{ flex: 1, py: { xs: 3, md: 4 }, pl: { xs: 0, md: 4 }, minWidth: 0 }}>
          <Outlet />
        </Box>
      </Container>

      <ToastHost />
    </Box>
  );
}
