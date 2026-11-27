import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useSettingsStore = create(
  persist(
    (set) => ({
      loja: {
        nome: "Artes e Sabores das Gurias",
        slogan: "Peças que transformam seu chimarrão em algo único",
        cidade: "Santa Maria - RS",
        whatsapp: "(55) 99196-5635",
        instagram: "@artesesaboresdasgurias",
        instagramUrl: "https://www.instagram.com/artesesaboresdasgurias/",
        email: "contato@artesesabores.com.br",
        politicaTrocas:
          "Trocas e devoluções em até 7 dias corridos após o recebimento, conforme o Código de Defesa do Consumidor.",
      },

      atualizarLoja: (dados) => set((s) => ({ loja: { ...s.loja, ...dados } })),
    }),
    // v3: troca do WhatsApp provisório pelo número real da loja — a chave nova evita que
    // navegadores que já abriram o protótipo continuem com o número antigo salvo.
    { name: "as-configuracoes-v3" }
  )
);
