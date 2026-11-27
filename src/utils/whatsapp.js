// Monta o link wa.me a partir de um telefone com DDD, ex: "(55) 99999-0000".
// Prefixa o código do país (55) — coincide com o DDD de Santa Maria, mas são dígitos distintos.
export function linkWhatsapp(numeroComDdd) {
  const digitos = String(numeroComDdd || "").replace(/\D/g, "");
  return `https://wa.me/55${digitos}`;
}

// Mesma coisa, mas com uma mensagem pré-preenchida (usado no fechamento de pedido via WhatsApp).
export function linkWhatsappComMensagem(numeroComDdd, mensagem) {
  return `${linkWhatsapp(numeroComDdd)}?text=${encodeURIComponent(mensagem || "")}`;
}

// Monta o texto da mensagem de pedido a partir dos itens do carrinho e do resumo de valores.
export function montarMensagemPedido({ itens, enderecoEntrega, metodoEnvio, subtotal, desconto, frete, total, cupom }) {
  const linhas = [];
  linhas.push("Olá! Gostaria de fechar o seguinte pedido:");
  linhas.push("");
  itens.forEach((item) => {
    const detalhes = [item.variantesLabel, item.personalizacaoTexto ? `personalização: "${item.personalizacaoTexto}"` : null]
      .filter(Boolean)
      .join(" · ");
    linhas.push(`• ${item.quantidade}x ${item.nome}${detalhes ? ` (${detalhes})` : ""} — ${formatarMoeda(item.precoUnitario * item.quantidade)}`);
  });
  linhas.push("");
  linhas.push(`Subtotal: ${formatarMoeda(subtotal)}`);
  if (desconto > 0) linhas.push(`Desconto${cupom ? ` (${cupom.codigo})` : ""}: -${formatarMoeda(desconto)}`);
  if (metodoEnvio) linhas.push(`Frete (${metodoEnvio.nome}): ${frete > 0 ? formatarMoeda(frete) : "Grátis"}`);
  linhas.push(`Total: ${formatarMoeda(total)}`);
  if (enderecoEntrega) {
    linhas.push("");
    linhas.push(
      `Entregar em: ${enderecoEntrega.logradouro}, ${enderecoEntrega.numero}${
        enderecoEntrega.complemento ? ` - ${enderecoEntrega.complemento}` : ""
      } - ${enderecoEntrega.bairro}, ${enderecoEntrega.cidade}/${enderecoEntrega.uf} · CEP ${enderecoEntrega.cep}`
    );
  }
  return linhas.join("\n");
}

function formatarMoeda(valor) {
  return Number(valor || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
