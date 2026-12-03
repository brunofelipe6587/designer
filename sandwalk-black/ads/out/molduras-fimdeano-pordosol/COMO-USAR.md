# Moldura do catálogo de sungas: Fim de Ano Sand Walk (pôr do sol)

Esta é a opção B, a escolhida. O céu vai do azul-noite ao laranja, com o sol se pondo atrás do produto. Embaixo fica uma
faixa azul-marinho com a oferta: **3 SUNGAS POR R$ 179**, "De R$ 209,70" riscado, **SAI POR R$ 59,67 CADA** e
"Válido até 31/12 ou enquanto durar o estoque".

| Arquivo | Para que serve |
|---|---|
| `...-moldura-<proporção>.png` | Camada de cima, com janela do produto transparente e contorno branco. |
| `...-fundo-<proporção>.jpg` | Camada de baixo: a mesma arte com a janela branca, combinando com as fotos do catálogo, que têm fundo branco. |
| `...-exemplo-<proporção>.jpg` | Só para visualizar. Não precisa subir. |

## Como trocar no anúncio
- **Moldura (frame):** em "Adicionar moldura → Personalizada", suba o `moldura-1x1` (PNG transparente, 1080×1080, menor que 1 MB).
- **Modelo de imagem (Commerce Manager → Catálogo → Modelos de imagem):** monte nesta ordem. No fundo vai o `fundo`, na tela
  toda. Em cima vai a camada de produto, dentro da janela, com cerca de 84% da largura dela. No topo vai a `moldura`, na tela
  toda. Repita em 4:5 e 9:16.

Janela do produto (x, y, largura × altura, em px):

| Proporção | Janela |
|---|---|
| 1:1 | 40, 150, 1000 × 590 |
| 4:5 | 40, 150, 1000 × 820 |
| 9:16 | 40, 375, 1000 × 610 |

No 9:16, a logo, o produto e a oferta ficam dentro da área segura dos Reels e Stories.
