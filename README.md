# Landing Íbex — Case Dener · v2

Reconstrução no padrão do Manual de Identidade Visual Íbex v2.0 (noir, bordô, Cormorant Garamond + Gobold, hairlines, hard-edged).

## Fontes

- **Gobold Bold e Gobold Uplow**: self-hosted em `assets/fonts/` (woff2, ~9 KB cada, convertidas do zip oficial).
- **Cormorant Garamond**: via Google Fonts com `preconnect` + `display=swap` (pesos 300/400/500 + itálicos).

## Sistema cromático Dener

Paleta, proporções (25/20/15/15/15/10) e papéis funcionais conforme o **Módulo 06 — Sistema Cromático** oficial do projeto. Latão nunca aparece como texto pequeno (3.6:1 — apenas texto grande ou filete decorativo, conforme a tabela WCAG do próprio módulo).

## Publicação (Netlify)

Arraste o conteúdo desta pasta `v2/` para um deploy manual. Se o domínio mudar de `https://ibex-landing.netlify.app/`, atualize `canonical`, `og:url`, `og:image`, `robots.txt` e `sitemap.xml`.

## O que mudou em relação à v1

- **Identidade**: paleta e tipografia do manual oficial (antes: Barlow Condensed + vermelho fora do padrão). Bordô com contenção — acento não-textual (réguas, CTA) para manter contraste AA.
- **Performance**: `loading="lazy"` em todas as imagens abaixo da dobra, `fetchpriority="high"` + preload na imagem do hero, `decoding="async"`, grain estático por seção (removido o overlay fixo com `mix-blend-mode`, caro em repaint).
- **Acessibilidade**: contraste AA verificado programaticamente em todas as combinações de texto, `:focus-visible` estilizado, carrossel navegável por teclado (setas), `prefers-reduced-motion` respeitado.
- **Rastreamento**: mesmos eventos da v1 (`ibex_cta_click`, `ibex_scroll_depth`, `ibex_time_on_page`, `ibex_case_slide_open`).

## Copy

Mantida integralmente da v1 — a estratégia não foi tocada.
