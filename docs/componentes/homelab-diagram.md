# HomelabDiagram

`components/HomelabDiagram.tsx` é a "Fig. 1" do hero: o homelab desenhado como diagrama. Clicando num bloco, abre a ficha com um comando real.

## Estrutura

- As linhas são SVG num `viewBox` fixo de 560×440. Os blocos são `<button>` HTML posicionados em `%` sobre esse viewBox, então tudo escala junto.
- As fontes usam `cqw` (container query), então diminuem com o desenho, não com a tela.
- `BOX` define posição e tamanho de cada bloco. `LINES` define os caminhos e qual bloco cada um alimenta. `ROUTES` são os percursos do pacote animado.

## Conteúdo

O texto vem de `site.homelab` (nos três idiomas). Cada nó tem `title`, `sub`, `spec` e `cmd`. Os comandos precisam ser reais: foram tirados do repo `ad-proxmox-homelab` (por exemplo, `clone-nodes.sh`).

## Interação e movimento

- Hover/foco/toque ativa um bloco: a linha dele fica laranja e a ficha aparece no rodapé (`aria-live`).
- As linhas se desenham ao entrar na tela (`motion.path`, `pathLength`).
- O pacote usa SMIL `animateMotion` em cadeia. Os ids são `hlp0`, `hlp1`… porque hífen quebra a sintaxe do `begin`.
- Com `prefers-reduced-motion`, não há pacote e as linhas aparecem prontas.

## Para mudar o desenho

Ajuste `BOX` e `LINES` juntos: os caminhos usam as coordenadas das bordas dos blocos.
