# Simuladores

`components/Simulators.tsx` traz dois simuladores que rodam só no navegador (nenhum chama API). Eles aparecem nos cards em destaque conforme o `slug`, em `components/sections/Projetos.tsx`.

## TicketSim (`backend-ticketeira`)

São 10 compras simultâneas para 5 ingressos.

- **Com lock** (`SELECT ... FOR UPDATE`): as compras são serializadas, 5 recebem 201 e 5 recebem 409.
- **Sem lock**: todas leem "5 livres" antes de qualquer commit e todas vendem, chegando a 10/5. O texto avisa que, no projeto real, o constraint `sold_tickets <= capacity` ainda barraria isso. É uma ilustração do problema, não do sistema.

## QueueSim (`raw-clang-crud`)

São 8 workers, uma fila de 128 e uma rajada de 200 conexões.

- A função pura `step()` faz um tick. Os workers avançam, as conexões novas entram na fila ou levam 503 se ela estiver cheia, e os workers livres puxam o próximo da fila.
- As constantes `PER_TICK`, `SERVICE` e `TICK_MS` definem o ritmo. Com os valores atuais, o resultado é cerca de 160 atendidas e 40 com 503.
- Invariante: `served + refused === TOTAL` ao final.

## Textos

Os textos ficam em `site.sims` nos três idiomas. `{served}` e `{refused}` são substituídos no resultado.

## Movimento reduzido

Com `prefers-reduced-motion`, o resultado aparece direto, sem animação: o TicketSim usa delays de 0 e o QueueSim roda o loop até o fim de forma síncrona.
