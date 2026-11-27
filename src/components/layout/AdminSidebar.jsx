import { NavLink } from "react-router-dom";
import { Box, Stack, Typography } from "@mui/material";

const links = [
  { to: "/admin/produtos", label: "Produtos" },
  { to: "/admin/produtos-principais", label: "Produtos Principais" },
];

// No computador: menu lateral. No celular/tablet: vira uma faixa de abas horizontal no topo.
export default function AdminSidebar() {
  return (
    <Box
      component="nav"
      sx={{
        width: { xs: "auto", md: 220 },
        flexShrink: 0,
        borderRight: { xs: 0, md: "1px solid" },
        borderBottom: { xs: "1px solid", md: 0 },
        borderColor: "divider",
        py: { xs: 0, md: 4 },
        pr: { xs: 0, md: 3 },
        mx: { xs: -2, sm: -3, md: 0 },
        px: { xs: 2, sm: 3, md: 0 },
      }}
    >
      <Typography
        variant="overline"
        color="text.secondary"
        sx={{ display: { xs: "none", md: "block" }, mb: 2 }}
      >
        Administração
      </Typography>
      <Stack
        direction={{ xs: "row", md: "column" }}
        spacing={{ xs: 0, md: 0.5 }}
        sx={{ overflowX: "auto", scrollbarWidth: "none", "&::-webkit-scrollbar": { display: "none" } }}
      >
        {links.map((l) => (
          <Typography
            key={l.to}
            component={NavLink}
            to={l.to}
            end={l.end}
            sx={{
              fontSize: 14,
              fontWeight: 600,
              whiteSpace: "nowrap",
              color: "text.secondary",
              py: { xs: 1.5, md: 1 },
              px: 1.5,
              borderLeft: { xs: 0, md: "2px solid transparent" },
              borderBottom: { xs: "2px solid transparent", md: 0 },
              "&.active": {
                color: "brand.dark",
                borderColor: "brand.main",
                bgcolor: { xs: "transparent", md: "background.default" },
              },
            }}
          >
            {l.label}
          </Typography>
        ))}
      </Stack>

      <Typography
        component={NavLink}
        to="/"
        sx={{ fontSize: 13, color: "text.secondary", display: { xs: "none", md: "block" }, mt: 4, px: 1.5 }}
      >
        Voltar à loja
      </Typography>
    </Box>
  );
}
