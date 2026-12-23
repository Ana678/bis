import { PRODUCTS } from "@/data/products";
import { SIZES, type SizeFilter, type CategoryId, type Product, type Size } from "@/types/product";

const getLetters = (product: Product): string[] => [product.filter ?? product.size].flat();

const hasLetter = (product: Product) =>
  getLetters(product).some((letter) => SIZES.includes(letter as Size));

export const findProduct = (id: string | undefined) =>
  PRODUCTS.find((product) => product.id === id);

export const matchesFilter = (product: Product, filter: SizeFilter) =>
  filter === "all" ||
  getLetters(product).includes(filter) ||
  (!!product.size && !hasLetter(product));

export const getAvailableSizes = (products: Product[]) =>
  SIZES.filter((size) =>
    products.some((product) => !product.sold && getLetters(product).includes(size)),
  );

export function getValidFilter(products: Product[], filter: SizeFilter): SizeFilter {
  if (filter === "all") return filter;
  const sizes = getAvailableSizes(products);
  return !sizes.length || sizes.includes(filter) ? filter : "all";
}

export const getCategoryProducts = (
  products: Product[],
  category: CategoryId,
  filter: SizeFilter = "all",
) =>
  products
    .filter((product) => product.category === category && matchesFilter(product, filter))
    .sort((a, b) => Number(a.sold) - Number(b.sold));
