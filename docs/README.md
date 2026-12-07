# Registros

Documentação técnica do portfólio: o que o código não conta sozinho (decisões, regras, armadilhas).
Como rodar, buildar e fazer deploy fica no [README da raiz](../README.md).

## Projeto

- [Arquitetura](arquitetura.md): export estático, rotas `[lang]`, i18n e o bot que atualiza os projetos
- [Design](design.md): a "prancha clara": tokens, classes utilitárias e convenções visuais

## Componentes

Os interativos têm registro próprio; os outros são curtos o bastante para ler direto no código.

| Componente | Registro | Onde aparece |
|---|---|---|
| `HatchPortrait` | [hatch-portrait.md](componentes/hatch-portrait.md) | Sobre (Detalhe A) |
| `HomelabDiagram` | [homelab-diagram.md](componentes/homelab-diagram.md) | Hero |
| `DraftingCursor` | [drafting-cursor.md](componentes/drafting-cursor.md) | Página toda |
| `TicketSim`, `QueueSim` | [simuladores.md](componentes/simuladores.md) | Cards da ticketeira e do servidor em C |
| `SheetHeading` | – | Título de cada seção ("Folha 0n / 05") |
| `Button`, `Nav`, `Reveal`, `TechIcon`, `EmailLink` | – | Gerais |

Ao criar um componente com comportamento não óbvio, adicione um registro em `componentes/` e uma linha aqui.
