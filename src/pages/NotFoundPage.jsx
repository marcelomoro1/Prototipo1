import { Link } from "react-router-dom";
import { Box, Container, Typography, Button } from "@mui/material";
import { LOGOS } from "../data/brand.js";

export default function NotFoundPage() {
  return (
    <Container maxWidth="sm" sx={{ py: 14, textAlign: "center" }}>
      <Box
        component="img"
        src={LOGOS.emblema}
        alt=""
        sx={{ width: 96, height: 96, borderRadius: "50%", display: "block", mx: "auto", mb: 3 }}
      />
      <Typography variant="overline" color="text.secondary">
        404
      </Typography>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Página não encontrada
      </Typography>
      <Button component={Link} to="/" variant="contained">
        Voltar à loja
      </Button>
    </Container>
  );
}
