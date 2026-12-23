import type { Product } from "@/types/product";

export const formatCurrency = (value: number) =>
  `R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: value % 1 ? 2 : 0 })}`;

export const formatPrice = (product: Product) =>
  product.price === null ? "consulte" : formatCurrency(product.price);

export const formatSize = (product: Product) => product.size || "a confirmar";

export function formatTotal(products: Product[]) {
  const prices = products.flatMap((product) => (product.price === null ? [] : [product.price]));
  if (!prices.length) return "a consultar";
  const sum = formatCurrency(prices.reduce((total, price) => total + price, 0));
  return prices.length === products.length ? sum : `${sum} + a consultar`;
}
