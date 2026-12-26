import { STORE } from "@/data/store";
import type { Product } from "@/types/product";
import { getSummary } from "@/utils/discount";
import { formatCurrency, formatSize, formatTotal } from "@/utils/format";

const getChatLink = (text: string) =>
  `https://wa.me/${STORE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;

export function getOrderLink(products: Product[], site = location.origin) {
  const lines = products.map((product) => {
    const price = product.price === null ? "preço a consultar" : formatCurrency(product.price);
    return `• ${product.name} (tamanho ${formatSize(product)}): ${price}\n${site}/peca/${product.id}`;
  });
  const { subtotal, percent, discount } = getSummary(products);
  const promotion = discount
    ? `Subtotal: ${formatCurrency(subtotal)}\nDesconto de ${percent}% (${products.length} peças): -${formatCurrency(discount)}\n`
    : "";
  return getChatLink(
    `Oi! Vim pelo site do ${STORE.name} e quero estas peças:\n\n${lines.join("\n")}\n\n${promotion}Total: ${formatTotal(products)}\n\nAinda estão disponíveis?`,
  );
}

export function getContactLink(product?: Product) {
  return getChatLink(
    product
      ? `Oi! Estou vendo a peça "${product.name}" (tamanho ${formatSize(product)}) no site do ${STORE.name} e queria falar com vocês.`
      : `Oi! Estou no site do ${STORE.name} e queria falar com vocês.`,
  );
}
