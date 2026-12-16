# Renato Oliveira — Design System

Direção visual padrão: **Victorian Deduction**. O conceito de investigação e arquitetura de sistemas orienta os detalhes técnicos da interface. Este sistema substitui a direção anterior, Editorial Engineering. `assets/css/tokens.css` concentra as cores e escalas; Tailwind 4 consome aliases dos mesmos valores.

## Cores

| Token | Valor | Uso |
| --- | --- | --- |
| `--surface-page` | `#0D0E10` | Fundo principal. |
| `--surface-raised` | `#15171B` | Cards e painéis. |
| `--content-primary` | `#E8DEC8` | Texto principal. |
| `--content-secondary` | `#BCB29F` | Texto secundário. |
| `--action-primary` | `#C89B54` | Ações e links. |
| `--action-on-primary` | `#0D0E10` | Texto sobre latão. |
| `--accent-editorial` | `#B58945` | Acentos restritos. |
| `--border-subtle` | `#2E2922` | Divisores. |
| `--border-control` | `#C89B54` | Controles. |
| `--focus-ring` | `#D6AE6C` | Foco de teclado. |

Success `#8FB99A`, Warning `#D6AE6C` e Error `#E49A91` são estados acompanhados por texto. Não usar latão escuro como texto essencial pequeno.

## Tipografia

Instrument Serif 400 para display e títulos; Geist Sans 400–700 para corpo e interface; IBM Plex Mono 400–500 para metadados. Escala: display `clamp(3.5rem, 8vw, 6rem)`, H1 `clamp(2.75rem, 5vw, 4.5rem)`, H2 `clamp(2.25rem, 4vw, 3.25rem)`, H3 `clamp(1.75rem, 3vw, 2.25rem)`, corpo 1 rem, pequeno .875 rem e rótulo .6875 rem. Corpo usa line height 1.6, títulos 1.12.

## Espaço e layout

Escala: 4, 8, 12, 16, 24, 32, 48, 64 e 96 px. Raios: 2, 4 e 8 px. Borda padrão: 1 px; foco: 2 px. Sem sombra pesada. Largura de leitura: 46 rem; container: 76 rem. Breakpoints: 640, 768, 1024 e 1280 px. Gutter: `clamp(1rem, 4vw, 2rem)`.

## Componentes e estados

- `BaseButton`: botão nativo `primary`, `secondary` ou `text`, com `type` e `disabled`. Alvo de 44 px, foco visível e deslocamento de 1 px ao pressionar.
- `BaseLink`: NuxtLink sublinhado, com `to` e `external`.
- `BaseCard`: artigo com superfície elevada e borda fina.
- `BaseContainer`: largura máxima com margens responsivas.
- `VictorianPlaqueBadge`: placa ornamental com `label` obrigatório, `variant` (`hero` ou `compact`) e `as` (`div`, `span` ou `p`). A arte PNG é decorativa; o texto visível é HTML e acompanha EN/PT-BR.
- Formulários usam `.form-label` e `.form-control`, rótulos associados e foco visível.

Hover altera o latão de modo discreto. `:focus-visible` usa contorno de 2 px com offset de 4 px. Disabled mantém semântica nativa. A Home preserva placeholders até verificação de dados.
