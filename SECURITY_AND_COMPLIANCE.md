# Segurança, Performance e Conformidade (LGPD) — Blink Zentraflux

## 1. Segurança de Aplicação
- **Content Security Policy (CSP):** Configurada via meta tag restritiva em `index.html`, limitando origens de scripts, estilos, fontes e imagens.
- **Proteção de Links Externos:** Todos os links com `target="_blank"` possuem `rel="noopener noreferrer"` para prevenção de *reverse tabnabbing*.
- **Headers Adicionais:** `X-Content-Type-Options: nosniff` e `referrer: strict-origin-when-cross-origin`.
- **Zero Segredos Expostos:** Nenhuma chave privada ou token sensível presente no código-fonte.

## 2. Conformidade Legal (LGPD — Lei nº 13.709/2018)
- **Política de Privacidade e Termos de Uso:** Acessíveis diretamente no rodapé através de modais nativos `<dialog>`, sem recarregamento de página ou links quebrados (`href="#"`).

## 3. Performance e Acessibilidade
- **Imagens em Next-Gen Formats:** Todas as imagens da seção de segmentos e logotipos servidas em `.webp` com fallback `.jpg`/`.png` via `<picture>`, dimensões explícitas (`width` e `height`) para **CLS = 0**.
- **Acessibilidade (WCAG AA/AAA):** Navegação completa por teclado, atributos `aria-*` semânticos no carrossel e respeito estrito à preferência `@media (prefers-reduced-motion: reduce)`.
