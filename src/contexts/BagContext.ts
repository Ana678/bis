import { createContext } from "react";
import type { Product } from "@/types/product";

export interface BagContextValue {
  products: Product[];
  has: (id: string) => boolean;
  add: (id: string) => void;
  remove: (id: string) => void;
}

export const BagContext = createContext<BagContextValue | null>(null);
