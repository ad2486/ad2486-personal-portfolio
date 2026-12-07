# Design: prancha clara

O site é uma prancha técnica: papel claro, grade azul, tinta cobalto e um carimbo laranja. Cada seção é uma "folha" numerada.

## Tokens (`app/globals.css`, `@theme`)

| Token | Valor | Uso |
|---|---|---|
| `bg` | `#f4f2ec` | Papel |
| `surface-2` | `#ebe8df` | Hover, caixas de simulação |
| `ink` | `#1f3fae` | Tinta principal: bordas, links, destaques |
| `text` | `#16181f` | Texto forte |
| `muted` | `#4a4d59` | Texto de apoio |
| `stamp` | `#b83a17` | Carimbo, erros e estados "ativos"; use pouco |
| `line` | `ink` a 22% | Divisórias finas |

O `themeColor` (`app/[lang]/layout.tsx`) acompanha o `bg`.

## Fontes (`app/fonts.ts`)

- **Newsreader** (`font-serif`): títulos, nomes, números grandes
- **IBM Plex Mono** (`font-mono`): rótulos, metadados, botões, sempre em caixa alta com tracking quando é rótulo
- **IBM Plex Sans**: corpo do texto

## Classes utilitárias (`globals.css`)

- `.sheet`: folha com borda de 1,5px e sombra deslocada. É o "card" do site.
- `.hollow`: número vazado (só contorno). Usado no `SheetHeading` e nos cards de projeto.
- `.marker`: marca-texto sob a palavra.
- `.ruler`: régua com traços (topo da nav).
- `.link-draw`: sublinhado que se desenha no hover.

## Convenções

- Todo bloco com `data-cota` ganha a cota de largura do `DraftingCursor`. Use em blocos grandes, não em itens pequenos.
- As seções usam `<SheetHeading n={…} total={5} …>`. Ao adicionar ou remover uma seção, atualize os números e o `05 / 05` do rodapé.
- Animações só com `transform`/`opacity` e sempre com fallback em `prefers-reduced-motion`.
