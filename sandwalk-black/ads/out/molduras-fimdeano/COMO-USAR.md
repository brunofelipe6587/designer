# Moldura do catálogo de sungas: Fim de Ano Sand Walk

Mesmo visual do banner de fim de ano: verde-esmeralda escuro, detalhes em dourado e a frase "Feche o ano na areia.".
Não tem presente nem laço.

Texto da oferta: **3 SUNGAS POR R$ 179**, "De R$ 209,70" riscado, **SAI POR R$ 59,67 CADA** e "Edição fim de ano · até 31/12".

Cada proporção tem 3 arquivos:

| Arquivo | Para que serve |
|---|---|
| `...-moldura-<proporção>.png` | Camada de cima: faixas verdes com a logo, a frase e a oferta. A janela do produto é transparente e tem contorno dourado. |
| `...-fundo-<proporção>.jpg` | Camada de baixo: faixas verdes e janela branca. As fotos do catálogo têm fundo branco, por isso o produto se mistura com a janela. |
| `...-exemplo-<proporção>.jpg` | Só para ver como fica com uma sunga do catálogo. Não precisa subir. |

Proporções: **1:1** (1080×1080, a do carrossel), **4:5** (1080×1350) e **9:16** (1080×1920). No 9:16, a logo, o produto e a oferta
ficam dentro da área segura dos Reels e Stories.

## Como trocar no anúncio
- **Moldura (frame), como no anúncio atual:** em "Adicionar moldura → Personalizada", suba o `moldura-1x1` (PNG transparente,
  1080×1080, menor que 1 MB) no lugar da moldura vermelha.
- **Modelo de imagem (Commerce Manager → Catálogo → Modelos de imagem):** monte nesta ordem. No fundo vai o `fundo`, na tela
  toda. Em cima vai a camada de produto, posicionada dentro da janela, com cerca de 84% da largura da janela. No topo vai a
  `moldura`, na tela toda. Repita em 4:5 e 9:16.

Janela do produto (x, y, largura × altura, em px):

| Proporção | Janela |
|---|---|
| 1:1 | 36, 128, 1008 × 640 |
| 4:5 | 36, 148, 1008 × 830 |
| 9:16 | 50, 380, 980 × 640 |

Valor por unidade: R$ 179 ÷ 3 = R$ 59,666…, arredondado para R$ 59,67.
