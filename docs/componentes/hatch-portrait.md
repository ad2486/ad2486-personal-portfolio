# HatchPortrait

`components/HatchPortrait.tsx` desenha a foto como gravura em hachura num `<canvas>`. Uma lupa 2:1 mostra a foto real por baixo.

## Como funciona

1. A imagem é reduzida ao tamanho do canvas e vira um mapa de escuridão (0..1) com **equalização de histograma**. Sem isso, uma foto majoritariamente escura vira um bloco azul e o rosto some.
2. São quatro famílias de linhas (45°, −45°, 0°, 90°). Cada uma só é traçada onde a escuridão passa do seu limiar (`FAMILIES[].t`): tons claros recebem uma camada e os escuros recebem as quatro.
3. A lupa (`LENS_R`, zoom 2) redesenha a foto real recortada num círculo. Ela atualiza os estilos direto no `pointermove`, sem `setState`, para não re-renderizar.

## A foto

`public/avatar.jpg` é a foto do canal do YouTube, recortada perto do rosto. O que se aprendeu testando:

- **Rosto grande no quadro.** Com mais zoom out, o fundo escuro domina a equalização, o rosto vira só "a parte clara" e perde toda a sombra.
- Selfie de corpo inteiro (elevador) não serve: o rosto fica pequeno e o metal refletido vira ruído. Recortar o fundo também não salvou.
- Baixar o limiar da primeira camada para hachurar tons claros apaga o rosto de vez.

## Ajustes

- Rosto ilegível: mexa nos limiares `t` ou no `SPACING`.
- No toque, a lupa aparece enquanto o dedo está pressionado. `touch-pan-y` mantém o scroll vertical funcionando.

## Fallback

Até o canvas ficar pronto (e sem JS), aparece um `<img>` em escala de cinza. O canvas tem `role="img"` e `aria-label`.
