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

Libre Baskerville 400 para display e títulos; Geist Sans 400–700 para corpo e interface; IBM Plex Mono 400–500 para metadados. Escala: display `clamp(3rem, 7vw, 5.25rem)`, H1 `clamp(2.5rem, 4.3vw, 4rem)`, H2 `clamp(2rem, 3.5vw, 2.8rem)`, H3 `clamp(1.5rem, 2.5vw, 2rem)`, corpo 1 rem, pequeno .875 rem e rótulo .6875 rem. Corpo usa line height 1.6, títulos 1.12.

## Espaço e layout

Escala: 4, 8, 12, 16, 24, 32, 48, 64 e 96 px. Raios: 2, 4 e 8 px. Borda padrão: 1 px; foco: 2 px. Sem sombra pesada. Largura de leitura: 46 rem; container: 76 rem. Breakpoints: 640, 768, 1024 e 1280 px. Gutter: `clamp(1rem, 4vw, 2rem)`.

## Componentes e estados

- `OrnateButton`: padrão para ações em forma de botão. Com `to`, renderiza um link; sem `to`, renderiza um botão nativo. Aceita `variant` (`primary` ou `secondary`), `disabled` e `type`. Moldura decorativa, alvo de 52 px e foco visível. `BaseButton` permanece como primitivo legado e não deve ser usado em novas ações.
- `BaseLink`: NuxtLink sublinhado, com `to` e `external`.
- `BaseCard`: artigo com superfície elevada e borda fina.
- `BaseContainer`: largura máxima com margens responsivas.
- `VictorianPlaqueBadge`: placa ornamental com `label` obrigatório, `variant` (`hero` ou `compact`) e `as` (`div`, `span` ou `p`). A arte PNG é decorativa; o texto visível é HTML e acompanha EN/PT-BR.
- Formulários usam `.form-label` e `.form-control`, rótulos associados e foco visível.

Hover altera o latão de modo discreto. `:focus-visible` usa contorno de 2 px com offset de 4 px. Disabled mantém semântica nativa. A Home preserva placeholders até verificação de dados.

## Home: livro aberto

A abertura da Home usa uma composição de duas páginas. `public/images/book-spread.png` preenche a seção como papel antigo com lombada central; `public/images/system-dossier.png` ocupa a página direita. Texto, navegação e ações permanecem em HTML na página esquerda. No tablet, o conteúdo passa a uma coluna; no celular, uma camada clara sobre o papel preserva a leitura. O dossiê é decorativo (`alt=""` e `aria-hidden` no contêiner).

Nesta seção, as cores semânticas são adaptadas ao papel: texto `#211C16`, secundário `#4D4338`, ação `#4B3725` e superfície `#F7EFD9`. O restante do site mantém a paleta escura. Use a arte somente na Home; mantenha os controles com áreas de toque de pelo menos 44 px e foco visível. Referência de composição: `docs/refs/home-novo.jpeg`.

### Molduras sobre papel

Na Home, os cantos e a placa de função usam arte transparente com filtro de dourado envelhecido (`--ornament-ink-filter`). O selo do portfólio usa a arte própria `public/images/victorian-portfolio-frame.png`, com arabescos laterais, para não parecer um botão. A placa de função usa `public/images/victorian-plaque-hero.png` recortada do novo anexo com transparência; a imagem mantém sua proporção natural para que o medalhão com `>_` permaneça circular. Dois travessões visuais enquadram o rótulo; o texto continua em HTML e acompanha o idioma. Em superfícies escuras, os componentes preservam a aparência original em latão.

As ações usam `OrnateButton` e a arte `public/images/victorian-plaque-compact.png` como moldura. A variante principal tem preenchimento dourado dentro do contorno; a secundária preserva o papel. Texto e ícones permanecem em HTML. O currículo permanece desabilitado até existir um PDF, sem perder legibilidade. Em telas estreitas, os controles ocupam a largura disponível.

### Ícones e ajustes das placas

`AppIcon` é o ponto único para ícones de interface. O conjunto começa com `arrow-up-right`, desenhado localmente como SVG de traço técnico fino (1,65 px), terminais retos e tamanho explícito. Ícones decorativos recebem `aria-hidden`; o texto da ação fornece o nome acessível. Novos ícones devem ser adicionados ao componente com a mesma geometria e espessura, sem caracteres Unicode soltos em botões. A biblioteca Iconify foi avaliada, mas um único ícone não justifica dependência e requisições extras.

A placa de função usa rótulo semibold, sem preenchimento adicional, centralizado com folga dentro da borda. O selo `PORTFOLIO — 2026` é menor que os botões e não sugere interação. O hover do botão primário altera apenas a cor interna, com transição de 180 ms; a moldura e o texto permanecem estáveis.

### Variante de botão em pergaminho

`ParchmentButton` é uma segunda apresentação de ação, em avaliação no link “Explore selected work”. Usa `public/images/parchment-button-frame.png`, derivada da referência enviada, com preenchimento de papel e borda dourada. Aceita `to`, `disabled` e `type`, preserva texto em HTML, foco de teclado e hover discreto. `ParchmentButton` também tem variante secundária para o currículo indisponível; `OrnateButton` continua disponível para outras ações.

### Marca junto ao nome

O título principal usa `public/images/name-ink-splash.png` como pontuação visual no lugar do ponto final. A imagem decorativa tem fundo transparente, escala relativa ao tamanho da fonte e não altera o nome acessível “Renato Oliveira.” do H1.

### Cantos junto à lombada

Em desktop, a Home apresenta quatro cantos externos e quatro cantos internos: dois na borda direita da página esquerda e dois na borda esquerda da página direita. Os cantos internos espelham a orientação dos externos e deixam uma pequena folga junto à lombada. Até 900 px, quando a composição passa a uma coluna, somente os quatro cantos externos aparecem.

Os ornamentos de canto usam escala menor (`clamp(3.25rem, 5vw, 4.75rem)`; 2.75 rem no mobile) e filtro sépia mais opaco para se integrar ao papel sem disputar atenção com os títulos.

### Divisor do header

O divisor inferior do header usa três linhas contínuas em CSS. A primeira é mais curta e discreta; a segunda e a terceira atravessam toda a largura, com cor e espessura crescentes. O divisor é decorativo e não recebe nome acessível.
