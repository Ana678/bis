export const SIZES = ["PP", "P", "M", "G", "GG"] as const;

export type Size = (typeof SIZES)[number];
export type SizeFilter = Size | "all";

export type CategoryId = "blusas" | "saias-e-shorts" | "calcas" | "vestidos" | "acessorios";

export interface Category {
  id: CategoryId;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  size: string;
  filter?: Size | Size[];
  price: number | null;
  measurements?: string;
  fabric?: string;
  condition?: string;
  photos: [string, ...string[]];
  focalPoint?: string;
  hideModel?: boolean;
  sold: boolean;
}
