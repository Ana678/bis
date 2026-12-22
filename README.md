# Bis Brechó

Site de brechó com vitrine, página da peça e sacola. O pedido é fechado pelo WhatsApp.
Feito em HTML, CSS e JavaScript, sem instalação: abra o `index.html` no navegador.

## Pastas

| Onde | O que tem |
|---|---|
| `pecas.js` | peças, preços, tamanhos e número do WhatsApp. **É o único arquivo do dia a dia.** |
| `roupas/` | fotos das peças |
| `img/` | gatos da entrada e da sacola |
| `css/`, `js/` | visual e funcionamento do site |
| `fontes/` | letras Caprasimo e Hanken Grotesk (licença SIL Open Font) |

Ícones do carrinho, das setas, da lixeira e de fechar: [Lucide](https://lucide.dev) (licença ISC).

## Dia a dia

- **Vendeu uma peça:** em `pecas.js`, troque `vendida: false` por `vendida: true`.
- **Peça nova:** ponha a foto em `roupas/`, copie um bloco em `pecas.js` e troque os dados.
- **Link de uma peça para os stories:** abra a peça no site e copie o endereço.

## Publicar na Vercel

Importe o repositório, escolha **Other** em "Framework Preset" e deixe o build vazio.
Cada mudança enviada ao GitHub atualiza o site.
