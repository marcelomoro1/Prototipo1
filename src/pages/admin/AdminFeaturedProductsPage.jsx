import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Typography,
  Stack,
  Box,
  TextField,
  Button,
  Paper,
  List,
  ListItem,
  Autocomplete,
} from "@mui/material";
import Money from "../../components/common/Money.jsx";
import ProductThumb from "../../components/common/ProductThumb.jsx";
import { useProductsStore } from "../../store/useProductsStore.js";
import { useToastStore } from "../../store/useToastStore.js";
import { precoMinimo } from "../../data/products.js";

export default function AdminFeaturedProductsPage() {
  const produtos = useProductsStore((s) => s.produtos);
  const alternarPrincipal = useProductsStore((s) => s.alternarPrincipal);
  const mostrarToast = useToastStore((s) => s.mostrar);
  const [selecionado, setSelecionado] = useState(null);

  const principais = produtos.filter((p) => p.destaque);
  const disponiveis = produtos.filter((p) => !p.destaque && p.ativo);

  function adicionar(produto) {
    if (!produto) return;
    alternarPrincipal(produto.id);
    mostrarToast(`"${produto.nome}" adicionado aos Produtos Principais.`);
    setSelecionado(null);
  }

  function remover(produto) {
    alternarPrincipal(produto.id);
    mostrarToast(`"${produto.nome}" removido dos Produtos Principais.`);
  }

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4">Produtos Principais</Typography>
        <Typography variant="body2" color="text.secondary">
          Produtos desta lista aparecem em destaque na página inicial da loja.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: 2.5 }}>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          Adicionar produto à lista
        </Typography>
        <Stack direction="row" spacing={2}>
          <Autocomplete
            fullWidth
            size="small"
            options={disponiveis}
            value={selecionado}
            onChange={(_, valor) => setSelecionado(valor)}
            getOptionLabel={(p) => p.nome}
            isOptionEqualToValue={(a, b) => a.id === b.id}
            renderInput={(params) => <TextField {...params} label="Buscar produto ativo" />}
            noOptionsText="Nenhum produto disponível"
          />
          <Button variant="contained" disabled={!selecionado} onClick={() => adicionar(selecionado)}>
            Adicionar
          </Button>
        </Stack>
      </Paper>

      <Box>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          {principais.length} produto(s) na lista
        </Typography>

        {principais.length === 0 ? (
          <Paper variant="outlined" sx={{ p: 4, textAlign: "center" }}>
            <Typography variant="body2" color="text.secondary">
              Nenhum produto principal ainda. Adicione produtos acima para destacá-los na Home.
            </Typography>
          </Paper>
        ) : (
          <List disablePadding component={Stack} spacing={1.5}>
            {principais.map((p) => (
              <ListItem key={p.id} disablePadding>
                <Paper
                  variant="outlined"
                  sx={{ p: 1.5, width: "100%", display: "flex", alignItems: "center", gap: 2 }}
                >
                  <Box sx={{ width: 48, height: 48, border: "1px solid", borderColor: "divider", overflow: "hidden", flexShrink: 0 }}>
                    <ProductThumb imagem={p.imagem} subcategoria={p.subcategoria} alt={p.nome} />
                  </Box>
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography component={Link} to={`/admin/produtos/${p.id}/editar`} variant="body2" sx={{ fontWeight: 600 }}>
                      {p.nome}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {p.subcategoria}
                    </Typography>
                  </Box>
                  <Money value={precoMinimo(p)} variant="body2" sx={{ fontWeight: 600 }} />
                  <Button size="small" color="error" onClick={() => remover(p)}>
                    Remover
                  </Button>
                </Paper>
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Stack>
  );
}
