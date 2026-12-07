# Arquitetura

## Export estático

- `next.config.ts` usa `output: "export"` e `trailingSlash: true`. O build gera `out/`, que é servido pelo nginx.
- Não há servidor Node em produção: nada de API routes, `headers()`, ISR, nem otimização de imagem (`images.unoptimized`).
- Tudo que é interativo roda no navegador (componentes `"use client"`).

## Idiomas

- As rotas ficam em `app/[lang]/` (pt, en, de; a lista está em `content/locales.ts`).
- `content/i18n.ts` lê o idioma com `next/root-params` e entrega o dicionário certo via `getSite()`. Qualquer Server Component pode chamar essa função, sem passar o idioma por props.
- Na raiz `/`, o nginx redireciona para o idioma do navegador.
- `app/global-not-found.tsx` é o 404 global, fora do `[lang]`.

## Conteúdo

- `content/site.ts` (pt) é a fonte principal. O tipo `Site` é `typeof site`, então mudar a estrutura em pt obriga en/de a seguirem: o `tsc` acusa.
- Os blocos `ui`, `homelab` e `sims` são textos de interface. Os outros são conteúdo, e o comentário no topo de `site.ts` vale: nada de afirmar o que não está nas fontes.
- Em `hero.title`, `*palavra*` vira itálico com marca-texto e `_palavra_` vira itálico azul (função `Title` em `Hero.tsx`).

## Bot de projetos

`.github/workflows/update-portfolio.yml` roda toda segunda e abre/atualiza o PR `bot/atualizar-portfolio`.

- Ele só mexe em `projects.items` e `projects.others.items`, nos três idiomas.
- A seleção vem das topics dos repos: `portfolio` vai para os projetos principais, `portfolio-outros` vai para "Outros no GitHub".
- Ele preserva `links`, `featured` e a ordem existente, e só acrescenta repos novos.
- Para destacar um projeto, use `featured: true` à mão. O bot não decide isso.
- Os simuladores ficam presos ao `slug` (`backend-ticketeira`, `raw-clang-crud`) em `Projetos.tsx`. Se um repo for renomeado, o simulador some sem dar erro.

## Verificação

```bash
npx next typegen && npx tsc --noEmit && npx eslint . && npm run build
```

## Imagem de compartilhamento

`app/[lang]/og.png/route.tsx` gera `/{lang}/og.png` (1200×630) no build, com `ImageResponse` do `next/og`. É a imagem do `og:image` e do `twitter:image`.

- É um route handler, e não `opengraph-image.tsx`, porque essa convenção exporta um arquivo **sem extensão**, que o nginx serviria como `application/octet-stream`.
- O gerador não lê woff2, então as fontes TTF ficam em `assets/og/` (Newsreader e IBM Plex Mono, licença OFL). Elas só são usadas no build.
- O texto vem de `hero.title`, `hero.sub`, `hero.tagline` e `homelab`. Ao mudar um deles, olhe `out/{pt,en,de}/og.png` depois do build. Títulos com mais de 55 caracteres usam fonte menor.
