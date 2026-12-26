# Bis Brechó

Loja de roupas femininas de segunda mão, com vitrine em forma de arara, página da peça e sacola. O pedido sai pronto para o WhatsApp, onde pagamento e entrega são combinados.

**No ar em [bis-brecho.vercel.app](https://bis-brecho.vercel.app)**

![Vitrine, página da peça, sacola e janela de ajuda no celular](docs/celular.webp)

## O que tem

- Vitrine por categoria, com cabides que balançam e filtro por tamanho
- Galeria com arraste e foto em tela cheia, com zoom por toque, pinça e rodinha
- Sacola que continua lá na próxima visita e se atualiza entre abas
- Mensagem do WhatsApp montada com as peças, os links e o total
- Tema claro por padrão, com tema escuro próprio nos navegadores de Android que escurecem sites sozinhos
- Navegação por teclado, foco cuidado e respeito a quem prefere menos movimento

![Vitrine no computador](docs/computador.webp)

## Tecnologias

React 19, TypeScript, Vite, React Router e CSS Modules. Testes com Vitest e Testing Library.

## Como rodar

```bash
npm install
npm run dev
```

| Comando | O que faz |
|---|---|
| `npm run dev` | abre o site no computador, atualizando a cada mudança |
| `npm test` | roda os testes |
| `npm run lint` | procura problemas no código |
| `npm run build` | confere os tipos e gera a versão final em `dist/` |

## Organização

```
src/
  assets/       fotos das peças, gatinhos e fontes
  data/         peças, categorias e dados da loja
  types/        formato de uma peça
  utils/        regras puras: preço, filtro, sacola, WhatsApp e zoom
  contexts/     estado compartilhado: sacola, filtro, avisos e ajuda
  hooks/        comportamentos: galeria, zoom, janelas e rolagem
  components/   peças de interface, cada uma com seu estilo
  pages/        vitrine, categoria, peça, sacola e não encontrada
  styles/       cores, fontes e estilo geral
```

## Decisões

- **Sem servidor.** O catálogo é um arquivo TypeScript: para uma loja pequena, editar um bloco e enviar basta, e o editor avisa se faltar algum dado.
- **Regras fora dos componentes.** Total, filtro, limpeza da sacola e conta do zoom são funções puras, testadas sem precisar de tela.
- **Context em vez de biblioteca de estado.** São quatro estados pequenos e independentes.
- **`<dialog>` do navegador.** Foco preso, Esc e fundo escurecido já vêm prontos, sem dependência.
- **Volta ao mesmo lugar.** Quem abre uma peça e volta encontra a vitrine e cada arara na posição em que deixou.
- **Tema escuro só como exceção.** O script em `index.html` liga o tema escuro no Samsung Internet e no Instagram do Android, quando o aparelho está no modo escuro. Nos outros navegadores, o site pede para ficar claro.
- **Links antigos continuam valendo.** A primeira versão, em JavaScript puro, usava `/#/peca/nome`. Esses endereços já compartilhados levam à página nova.

## Dia a dia da loja

- **Vendeu uma peça:** em `src/data/products.ts`, troque `sold: false` por `sold: true`.
- **Peça nova:** ponha a foto `.webp` em `src/assets/clothes/`, copie um bloco em `src/data/products.ts` e troque os dados.
- **Promoção:** em `src/data/promotion.ts`, mude as quantidades e os descontos, do menor para o maior. Para encerrar, deixe a lista vazia: `[]`.
- **Publicar:** cada mudança enviada à `main` atualiza o site na Vercel. A configuração está em `vercel.json`.

## Créditos

Ícones [Lucide](https://lucide.dev) (ISC). Fontes Caprasimo e Hanken Grotesk (SIL Open Font License).
