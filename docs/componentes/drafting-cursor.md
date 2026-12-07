# DraftingCursor

`components/DraftingCursor.tsx` é uma camada fixa que transforma o mouse num cursor de prancheta. Mostra:

- duas linhas-guia (vertical e horizontal) seguindo o ponteiro;
- as coordenadas da página (`x 0000 · y 0000`) no canto;
- uma **cota** com a largura em px acima do bloco `[data-cota]` sob o ponteiro.

## Regras

- Só liga com `(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)`. No celular e para quem pede menos movimento, não renderiza nada.
- `pointer-events: none` e `aria-hidden`: nunca intercepta clique e não aparece para leitores de tela.
- Atualiza via `requestAnimationFrame`, também no scroll, escrevendo os estilos direto (sem estado React).

Está montado uma vez em `app/[lang]/page.tsx`. Para um bloco ganhar cota, basta o atributo `data-cota`.
