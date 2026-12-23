import { useMemo, useState, type ReactNode } from "react";
import { FilterContext } from "@/contexts/FilterContext";
import type { SizeFilter } from "@/types/product";

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<SizeFilter>("all");
  const value = useMemo(() => ({ filter, setFilter }), [filter]);

  return <FilterContext value={value}>{children}</FilterContext>;
}
