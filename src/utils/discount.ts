import { PROMOTION } from "@/data/promotion";
import type { Product } from "@/types/product";

export function getSummary(products: Product[], promotion = PROMOTION) {
  const subtotal = products.reduce((sum, { price }) => sum + (price ?? 0), 0);
  const percent = promotion.findLast(({ count }) => products.length >= count)?.percent ?? 0;
  const discount = Math.round(subtotal * percent) / 100;
  return { subtotal, percent, discount, total: subtotal - discount };
}

export function getNextTier(count: number, promotion = PROMOTION) {
  const tier = promotion.find((option) => option.count > count);
  return tier && { missing: tier.count - count, percent: tier.percent };
}
