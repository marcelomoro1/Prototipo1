import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Stack,
  Box,
  TextField,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  Switch,
  Paper,
  FormControlLabel,
} from "@mui/material";
import Money from "../../components/common/Money.jsx";
import ProductThumb from "../../components/common/ProductThumb.jsx";
import { useProductsStore } from "../../store/useProductsStore.js";
import { precoMinimo } from "../../data/products.js";

export default function AdminProductsPage() {
  const produtos = useProductsStore((s) => s.produtos);
  const alternarAtivo = useProductsStore((s) => s.alternarAtivo);
  const [busca, setBusca] = useState("");

  const lista = produtos.filter((p) =>
    `${p.nome} ${p.categoria} ${p.subcategoria}`.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <Stack spacing={3}>
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 2, flexWrap: "wrap" }}>
        <Box>
          <Typography variant="h4">Produtos</Typography>
          <Typography variant="body2" color="text.secondary">
            {produtos.length} produto(s) cadastrados
          </Typography>
        </Box>
        <Button component={Link} to="/admin/produtos/novo" variant="contained">
          Novo produto
        </Button>
      </Stack>

      <TextField
        placeholder="Buscar por nome ou categoria"
        size="small"
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        sx={{ maxWidth: { md: 360 } }}
        fullWidth
      />

      {/* Celular e tablet: um card por produto (a tabela não cabe na tela) */}
      <Stack spacing={1.5} sx={{ display: { xs: "flex", md: "none" } }}>
        {lista.map((p) => (
          <Paper key={p.id} variant="outlined" sx={{ p: 1.5 }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
              <Box
                component={Link}
                to={`/admin/produtos/${p.id}/editar`}
                sx={{ width: 64, height: 64, border: "1px solid", borderColor: "divider", overflow: "hidden", flexShrink: 0 }}
              >
                <ProductThumb imagem={p.imagem} subcategoria={p.subcategoria} alt={p.nome} />
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  component={Link}
                  to={`/admin/produtos/${p.id}/editar`}
                  variant="body2"
                  sx={{ fontWeight: 600, display: "block", lineHeight: 1.35 }}
                >
                  {p.nome}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                  {p.subcategoria}
                </Typography>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mt: 0.5, flexWrap: "wrap" }}>
                  <Money value={precoMinimo(p)} variant="body2" sx={{ fontWeight: 700 }} />
                  <Typography variant="caption" color={p.estoque === 0 ? "error.main" : "text.secondary"}>
                    Estoque: {p.estoque}
                  </Typography>
                  {p.destaque && <Chip size="small" label="Principal" color="primary" variant="outlined" />}
                </Stack>
              </Box>
            </Stack>
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center", mt: 1, pt: 1, borderTop: "1px solid", borderColor: "divider" }}
            >
              <FormControlLabel
                control={<Switch size="small" checked={p.ativo} onChange={() => alternarAtivo(p.id)} />}
                label={
                  <Typography variant="caption" color={p.ativo ? "success.main" : "text.secondary"} sx={{ fontWeight: 600 }}>
                    {p.ativo ? "Ativo na loja" : "Inativo"}
                  </Typography>
                }
                sx={{ ml: 0 }}
              />
              <Button size="small" variant="outlined" component={Link} to={`/admin/produtos/${p.id}/editar`}>
                Editar
              </Button>
            </Stack>
          </Paper>
        ))}
        {lista.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            Nenhum produto encontrado.
          </Typography>
        )}
      </Stack>

      {/* Computador: tabela completa */}
      <Table size="small" sx={{ display: { xs: "none", md: "table" } }}>
        <TableHead>
          <TableRow>
            <TableCell sx={{ width: 56 }} />
            <TableCell>Produto</TableCell>
            <TableCell>Categoria</TableCell>
            <TableCell align="right">Preço</TableCell>
            <TableCell align="right">Estoque</TableCell>
            <TableCell align="center">Status</TableCell>
            <TableCell align="right">Ações</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {lista.map((p) => (
            <TableRow key={p.id} hover>
              <TableCell>
                <Box sx={{ width: 40, height: 40, border: "1px solid", borderColor: "divider", overflow: "hidden" }}>
                  <ProductThumb imagem={p.imagem} subcategoria={p.subcategoria} alt={p.nome} />
                </Box>
              </TableCell>
              <TableCell>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                  <Typography component={Link} to={`/admin/produtos/${p.id}/editar`} variant="body2" sx={{ fontWeight: 600 }}>
                    {p.nome}
                  </Typography>
                  {p.destaque && <Chip size="small" label="Principal" color="primary" variant="outlined" />}
                </Stack>
              </TableCell>
              <TableCell>
                <Typography variant="body2" color="text.secondary">
                  {p.subcategoria}
                </Typography>
              </TableCell>
              <TableCell align="right">
                <Money value={precoMinimo(p)} variant="body2" />
              </TableCell>
              <TableCell align="right">
                <Typography variant="body2" color={p.estoque === 0 ? "error.main" : "text.primary"}>
                  {p.estoque}
                </Typography>
              </TableCell>
              <TableCell align="center">
                <Stack direction="row" spacing={1} sx={{ justifyContent: "center", alignItems: "center" }}>
                  <Switch size="small" checked={p.ativo} onChange={() => alternarAtivo(p.id)} />
                  <Chip size="small" label={p.ativo ? "Ativo" : "Inativo"} variant="outlined" color={p.ativo ? "success" : "default"} />
                </Stack>
              </TableCell>
              <TableCell align="right">
                <Button size="small" component={Link} to={`/admin/produtos/${p.id}/editar`}>
                  Editar
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}
