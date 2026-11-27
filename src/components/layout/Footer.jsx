import { Link } from "react-router-dom";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import { FaWhatsapp, FaInstagram } from "react-icons/fa6";
import { CATEGORIAS } from "../../data/categories.js";
import { LOGOS, SLOGAN } from "../../data/brand.js";
import { useSettingsStore } from "../../store/useSettingsStore.js";
import { linkWhatsapp } from "../../utils/whatsapp.js";

const linkExternoSx = {
  alignItems: "center",
  color: "rgba(255,255,255,0.72)",
  transition: "color 0.15s ease",
};

export default function Footer() {
  const loja = useSettingsStore((s) => s.loja);

  return (
    <Box component="footer" sx={{ mt: 10, bgcolor: "brand.ink", color: "rgba(255,255,255,0.72)" }}>
      <Box sx={{ height: 4, bgcolor: "brand.main" }} />
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", mb: 2 }}>
              <Box
                component="img"
                src={LOGOS.seloPreto}
                alt={`${loja.nome} — ${SLOGAN}`}
                sx={{ width: { xs: 112, md: 128 }, height: { xs: 112, md: 128 }, flexShrink: 0, display: "block" }}
              />
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#FFFFFF", lineHeight: 1.3 }}>
                  {loja.nome}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: '"Petit Formal Script", "Fraunces", cursive',
                    fontSize: 17,
                    color: "brand.gold",
                    mt: 0.75,
                  }}
                >
                  {SLOGAN}
                </Typography>
              </Box>
            </Stack>
            <Typography variant="body2" sx={{ maxWidth: 380 }}>
              A {loja.nome} nasceu em {loja.cidade} do amor pela tradição do chimarrão. Cada peça é
              escolhida ou produzida artesanalmente para carregar identidade e afeto.
            </Typography>
            <Typography variant="body2" sx={{ mt: 2 }}>
              Enviamos para todo o Brasil.
            </Typography>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography variant="overline" sx={{ color: "brand.gold" }}>
              Categorias
            </Typography>
            <Stack sx={{ mt: 1.5 }} spacing={1}>
              {CATEGORIAS.map((c) => (
                <Typography
                  key={c.slug}
                  component={Link}
                  to={`/categoria/${c.slug}`}
                  variant="body2"
                  sx={{ "&:hover": { color: "#FFFFFF" } }}
                >
                  {c.nome}
                </Typography>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 6, sm: 4, md: 2 }}>
            <Typography variant="overline" sx={{ color: "brand.gold" }}>
              Institucional
            </Typography>
            <Stack sx={{ mt: 1.5 }} spacing={1}>
              <Typography component={Link} to="/pedidos" variant="body2" sx={{ "&:hover": { color: "#FFFFFF" } }}>
                Meus pedidos
              </Typography>
              <Typography component={Link} to="/conta" variant="body2" sx={{ "&:hover": { color: "#FFFFFF" } }}>
                Minha conta
              </Typography>
              <Typography variant="body2" title={loja.politicaTrocas} sx={{ cursor: "help" }}>
                Trocas e devoluções
              </Typography>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 4, md: 3 }}>
            <Typography variant="overline" sx={{ color: "brand.gold" }}>
              Atendimento
            </Typography>
            <Stack sx={{ mt: 1.5 }} spacing={1}>
              <Stack
                direction="row"
                spacing={0.75}
                component="a"
                href={linkWhatsapp(loja.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ...linkExternoSx, "&:hover": { color: "#25D366" } }}
              >
                <FaWhatsapp size={16} />
                <Typography variant="body2" color="inherit" sx={{ whiteSpace: "nowrap" }}>
                  {loja.whatsapp}
                </Typography>
              </Stack>
              <Stack
                direction="row"
                spacing={0.75}
                component="a"
                href={loja.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ ...linkExternoSx, "&:hover": { color: "#E1306C" } }}
              >
                <FaInstagram size={16} />
                <Typography variant="body2" color="inherit">
                  {loja.instagram}
                </Typography>
              </Stack>
              <Typography variant="body2">{loja.cidade}</Typography>
            </Stack>
          </Grid>
        </Grid>

        <Typography
          variant="caption"
          sx={{ display: "block", mt: 6, pt: 3, borderTop: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.5)" }}
        >
          © 2026 {loja.nome} — protótipo para avaliação (pagamentos ainda não são processados de verdade).
        </Typography>
      </Container>
    </Box>
  );
}
