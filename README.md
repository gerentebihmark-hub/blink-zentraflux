# Zentraflux — Blink (Hub Oficial de Links e Soluções)

Hub institucional ultra-rápido da **Zentraflux Energia Inteligente** (`https://zentraflux.com.br/`), desenvolvido no padrão **BMK** (arquitetura inspirada no Blink NEXUS, minimalista, sem pills e sem redundância textual).

## Estrutura do Projeto

- `index.html` — Marcação semântica HTML5, metadados Open Graph, JSON-LD (`Organization`), CSP e modais legais nativos (`<dialog>`).
- `style.css` — Layout responsivo mobile-first (`max-width: 520px`), atmosfera técnica e animações otimizadas para GPU.
- `src/css/tokens.css` — Variáveis CSS com a paleta oficial do Brand Guide Zentraflux (`#0C1536`, `#005DA8`, `#00AEED`, `#20BA9F`, `#F3F6F8`) e tipografia `Asap` + `Plus Jakarta Sans`.
- `src/css/components.css` — Componentes modulares (Header, Stats Card 3 colunas, Pilha de CTAs, Carrossel 3D de 7 segmentos e Rodapé com assinatura BMK).
- `src/js/carousel.js` — Carrossel 3D interativo com suporte a swipe touch, arraste via mouse, botões, indicadores retangulares e teclado (`ArrowLeft` / `ArrowRight`).
- `src/js/modal.js` — Controle acessível dos modais de Política de Privacidade e Termos de Uso.
- `src/js/analytics.js` — Disparo de eventos para `dataLayer` (GA4/GTM).
- `public/` — Logos oficiais Zentraflux e BMK em `.webp`/`.png` e imagens otimizadas dos 7 setores industriais (`public/segments/`).

## Como Executar

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento
npm run dev

# Gerar build otimizado de produção
npm run build
```
