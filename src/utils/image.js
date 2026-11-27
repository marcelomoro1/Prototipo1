// Lê um arquivo de imagem e devolve um data URL redimensionado (mantém a proporção,
// largura máxima abaixo) — evita estourar a cota do localStorage com fotos muito grandes.
const LARGURA_MAXIMA = 1200;
const QUALIDADE_JPEG = 0.82;

export function arquivoParaDataUrl(arquivo) {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader();
    leitor.onerror = () => reject(new Error("Não foi possível ler o arquivo."));
    leitor.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Arquivo não é uma imagem válida."));
      img.onload = () => {
        const escala = Math.min(1, LARGURA_MAXIMA / img.width);
        const largura = Math.round(img.width * escala);
        const altura = Math.round(img.height * escala);

        const canvas = document.createElement("canvas");
        canvas.width = largura;
        canvas.height = altura;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, largura, altura);
        resolve(canvas.toDataURL("image/jpeg", QUALIDADE_JPEG));
      };
      img.src = leitor.result;
    };
    leitor.readAsDataURL(arquivo);
  });
}
