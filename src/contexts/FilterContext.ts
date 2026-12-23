import { createContext } from "react";
import type { SizeFilter } from "@/types/product";

export interface FilterContextValue {
  filter: SizeFilter;
  setFilter: (filter: SizeFilter) => void;
}

export const FilterContext = createContext<FilterContextValue | null>(null);
