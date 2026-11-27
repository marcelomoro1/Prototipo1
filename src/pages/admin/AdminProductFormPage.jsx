import { useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Typography,
  Stack,
  Box,
  TextField,
  Button,
  MenuItem,
  Grid,
  Paper,
  Divider,
  IconButton,
  Chip,
  Autocomplete,
} from "@mui/material";
import { useProductsStore } from "../../store/useProductsStore.js";
import { useCategoriesStore } from "../../store/useCategoriesStore.js";
import { useToastStore } from "../../store/useToastStore.js";
import { arquivoParaDataUrl } from "../../utils/image.js";

const PRODUTO_VAZIO = {
  id: "",
  nome: "",
  categoria: "",
  subcategoria: "",
  precoBase: "",
  precoPromocional: "",
  descricaoCurta: "",
  descricaoCompleta: "",
  material: "",
  peso: "",
  quantidade: "",
  estoque: 0,
  tags: [],
  imagens: [],
};

const CORES_SUGERIDAS = [
  "Natural",
  "Branco",
  "Preto",
  "Marrom",
  "Bege",
  "Dourado",
  "Prateado",
  "Verde",
  "Azul",
  "Vermelho",
  "Amarelo",
  "Rosa",
  "Lilás",
];

// Separa o grupo de variantes "cor" (gerenciado neste formulário) de quaisquer outros
// grupos que o produto já tivesse (ex: Tamanho, de cadastros antigos) — esses são
// preservados sem uma UI própria aqui, só para não perder dados ao editar.
function gruposDeVariantes(produto) {
  const variantes = produto?.variantes || [];
  const grupoCor = variantes.find((g) => g.chave === "cor");
  return {
    cor: grupoCor?.opcoes?.[0]?.valor || "",
    coresExtras: grupoCor?.opcoes?.slice(1) || [],
    outrasVariantes: variantes.filter((g) => g.chave !== "cor"),
  };
}

export default function AdminProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editando = Boolean(id);

  const produtoExistente = useProductsStore((s) => (editando ? s.buscarPorId(id) : null));
  const criar = useProductsStore((s) => s.criar);
  const atualizar = useProductsStore((s) => s.atualizar);
  const categorias = useCategoriesStore((s) => s.categorias);
  const mostrarToast = useToastStore((s) => s.mostrar);

  const [form, setForm] = useState(() => {
    if (editando && produtoExistente) {
      const { cor, coresExtras, outrasVariantes } = gruposDeVariantes(produtoExistente);
      return {
        ...produtoExistente,
        precoBase: String(produtoExistente.precoBase),
        precoPromocional: produtoExistente.precoPromocional ? String(produtoExistente.precoPromocional) : "",
        peso: produtoExistente.peso ?? "",
        quantidade: produtoExistente.quantidade ?? "",
        imagens: produtoExistente.imagens?.length
          ? produtoExistente.imagens
          : produtoExistente.imagem
            ? [produtoExistente.imagem]
            : [],
        cor,
        coresExtras,
        outrasVariantes,
      };
    }
    return { ...PRODUTO_VAZIO, cor: "", coresExtras: [], outrasVariantes: [] };
  });
  const [enviandoFotos, setEnviandoFotos] = useState(false);
  const inputFotosRef = useRef(null);

  function campo(chave) {
    return { value: form[chave], onChange: (e) => setForm((f) => ({ ...f, [chave]: e.target.value })) };
  }

  function adicionarCorExtra() {
    setForm((f) => ({ ...f, coresExtras: [...f.coresExtras, { valor: "", precoAdicional: 0 }] }));
  }
  function atualizarCorExtra(idx, dados) {
    setForm((f) => ({ ...f, coresExtras: f.coresExtras.map((o, i) => (i === idx ? { ...o, ...dados } : o)) }));
  }
  function removerCorExtra(idx) {
    setForm((f) => ({ ...f, coresExtras: f.coresExtras.filter((_, i) => i !== idx) }));
  }

  async function adicionarFotos(e) {
    const arquivos = Array.from(e.target.files || []);
    e.target.value = "";
    if (arquivos.length === 0) return;
    setEnviandoFotos(true);
    try {
      const dataUrls = await Promise.all(arquivos.map(arquivoParaDataUrl));
      setForm((f) => ({ ...f, imagens: [...f.imagens, ...dataUrls] }));
    } catch {
      mostrarToast("Não foi possível carregar uma das fotos.", "error");
    } finally {
      setEnviandoFotos(false);
    }
  }
  function removerFoto(idx) {
    setForm((f) => ({ ...f, imagens: f.imagens.filter((_, i) => i !== idx) }));
  }
  function tornarCapa(idx) {
    setForm((f) => {
      const imagens = [...f.imagens];
      const [foto] = imagens.splice(idx, 1);
      imagens.unshift(foto);
      return { ...f, imagens };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const grupoCor = form.cor.trim()
      ? [
          {
            chave: "cor",
            label: "Cor",
            opcoes: [
              { valor: form.cor.trim(), precoAdicional: 0 },
              ...form.coresExtras
                .filter((o) => o.valor.trim())
                .map((o) => ({ valor: o.valor.trim(), precoAdicional: Number(o.precoAdicional) || 0 })),
            ],
          },
        ]
      : [];

    const { cor: _cor, coresExtras: _coresExtras, outrasVariantes, ...resto } = form;

    const dados = {
      ...resto,
      precoBase: Number(form.precoBase),
      precoPromocional: form.precoPromocional ? Number(form.precoPromocional) : null,
      estoque: Number(form.estoque),
      peso: form.peso !== "" ? Number(form.peso) : null,
      quantidade: form.quantidade !== "" ? Number(form.quantidade) : null,
      imagens: form.imagens,
      imagem: form.imagens[0] || null,
      variantes: [...outrasVariantes, ...grupoCor],
    };

    if (editando) {
      atualizar(id, dados);
      mostrarToast("Produto atualizado.");
    } else {
      criar(dados);
      mostrarToast("Produto cadastrado.");
    }
    navigate("/admin/produtos");
  }

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Button size="small" onClick={() => navigate("/admin/produtos")} sx={{ mb: 1, px: 0 }}>
        ← Voltar aos produtos
      </Button>
      <Typography variant="h4" sx={{ mb: 3 }}>
        {editando ? "Editar produto" : "Novo produto"}
      </Typography>

      <Grid container spacing={{ xs: 3, md: 4 }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Stack spacing={2}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField
                label="Código do produto (SKU)"
                sx={{ flex: 1 }}
                disabled={editando}
                helperText={editando ? "Não pode ser alterado" : "Opcional — gerado automaticamente se vazio"}
                {...campo("id")}
              />
              <TextField label="Nome" required sx={{ flex: 2 }} {...campo("nome")} />
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField label="Categoria" select required sx={{ flex: 1 }} {...campo("categoria")}>
                {categorias.map((c) => (
                  <MenuItem key={c.slug} value={c.slug}>
                    {c.nome}
                  </MenuItem>
                ))}
              </TextField>
              <TextField label="Subcategoria" required sx={{ flex: 1 }} {...campo("subcategoria")} />
            </Stack>
            <TextField label="Material" required {...campo("material")} />
            <TextField label="Descrição curta" required {...campo("descricaoCurta")} />
            <TextField label="Descrição completa" required multiline minRows={3} {...campo("descricaoCompleta")} />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField label="Preço base (R$)" type="number" required sx={{ flex: 1 }} {...campo("precoBase")} />
              <TextField label="Preço promocional (R$)" type="number" sx={{ flex: 1 }} {...campo("precoPromocional")} />
              <TextField label="Estoque" type="number" required sx={{ flex: 1 }} {...campo("estoque")} />
            </Stack>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
              <TextField label="Peso (g)" type="number" sx={{ flex: 1 }} {...campo("peso")} />
              <TextField label="Quantidade (itens no kit)" type="number" sx={{ flex: 1 }} {...campo("quantidade")} />
            </Stack>

            <Paper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 } }}>
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  Fotos do produto
                </Typography>
                <Button size="small" disabled={enviandoFotos} onClick={() => inputFotosRef.current?.click()}>
                  {enviandoFotos ? "Enviando..." : "+ Adicionar fotos"}
                </Button>
                <input
                  ref={inputFotosRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={adicionarFotos}
                />
              </Stack>

              {form.imagens.length === 0 ? (
                <Typography variant="caption" color="text.secondary">
                  Nenhuma foto adicionada — o produto exibirá um espaço reservado no lugar da imagem.
                </Typography>
              ) : (
                <Grid container spacing={1.5}>
                  {form.imagens.map((src, idx) => (
                    <Grid key={idx} size={{ xs: 6, sm: 4 }}>
                      <Box
                        sx={{
                          position: "relative",
                          aspectRatio: "1 / 1",
                          border: "1px solid",
                          borderColor: idx === 0 ? "primary.main" : "divider",
                          overflow: "hidden",
                        }}
                      >
                        <Box
                          component="img"
                          src={src}
                          alt={`Foto ${idx + 1}`}
                          sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                        <IconButton
                          size="small"
                          aria-label="Remover foto"
                          onClick={() => removerFoto(idx)}
                          sx={{
                            position: "absolute",
                            top: 2,
                            right: 2,
                            bgcolor: "background.paper",
                            "&:hover": { bgcolor: "background.paper" },
                          }}
                        >
                          ×
                        </IconButton>
                        {idx === 0 ? (
                          <Chip size="small" label="Capa" color="primary" sx={{ position: "absolute", bottom: 2, left: 2 }} />
                        ) : (
                          <Button
                            size="small"
                            onClick={() => tornarCapa(idx)}
                            sx={{
                              position: "absolute",
                              bottom: 2,
                              left: 2,
                              minWidth: 0,
                              px: 0.75,
                              fontSize: 11,
                              bgcolor: "background.paper",
                              "&:hover": { bgcolor: "background.paper" },
                            }}
                          >
                            Tornar capa
                          </Button>
                        )}
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              )}
            </Paper>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Paper variant="outlined" sx={{ p: { xs: 2, sm: 2.5 } }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Cores
            </Typography>

            <Autocomplete
              freeSolo
              size="small"
              options={CORES_SUGERIDAS}
              inputValue={form.cor}
              onInputChange={(_, valor) => setForm((f) => ({ ...f, cor: valor }))}
              renderInput={(params) => <TextField {...params} label="Cor principal" />}
              sx={{ mb: 2.5 }}
            />

            <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 1.5 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                Cores extras disponíveis
              </Typography>
              <Button size="small" onClick={adicionarCorExtra}>
                + Cor extra
              </Button>
            </Stack>

            <Stack spacing={1}>
              {form.coresExtras.map((o, idx) => (
                <Stack key={idx} direction="row" spacing={1}>
                  <TextField
                    size="small"
                    label="Cor"
                    fullWidth
                    value={o.valor}
                    onChange={(e) => atualizarCorExtra(idx, { valor: e.target.value })}
                  />
                  <TextField
                    size="small"
                    label="+ R$"
                    type="number"
                    sx={{ width: { xs: 96, sm: 130 }, flexShrink: 0 }}
                    value={o.precoAdicional}
                    onChange={(e) => atualizarCorExtra(idx, { precoAdicional: Number(e.target.value) })}
                  />
                  <IconButton size="small" aria-label="Remover cor" onClick={() => removerCorExtra(idx)}>
                    ×
                  </IconButton>
                </Stack>
              ))}
              {form.coresExtras.length === 0 && (
                <Typography variant="caption" color="text.secondary">
                  Nenhuma cor extra — o produto será vendido só na cor principal.
                </Typography>
              )}
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Divider sx={{ my: { xs: 3, md: 4 } }} />

      <Stack direction={{ xs: "column", sm: "row" }} spacing={{ xs: 1, sm: 2 }}>
        <Button type="submit" variant="contained" size="large" sx={{ width: { xs: "100%", sm: "auto" } }}>
          {editando ? "Salvar alterações" : "Cadastrar produto"}
        </Button>
        <Button size="large" onClick={() => navigate("/admin/produtos")}>
          Cancelar
        </Button>
      </Stack>
    </Box>
  );
}
