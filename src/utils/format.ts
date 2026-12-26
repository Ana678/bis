import type { Product } from "@/types/product";
import { getSummary } from "@/utils/discount";

export const formatCurrency = (value: number) =>
  `R$ ${value.toLocaleString("pt-BR", { minimumFractionDigits: value % 1 ? 2 : 0 })}`;

export const formatPrice = (product: Product) =>
  product.price === null ? "consulte" : formatCurrency(product.price);

export const formatSize = (product: Product) => product.size || "a confirmar";

export function formatTotal(products: Product[]) {
  if (products.every(({ price }) => price === null)) return "a consultar";
  const total = formatCurrency(getSummary(products).total);
  return products.some(({ price }) => price === null) ? `${total} + a consultar` : total;
}
