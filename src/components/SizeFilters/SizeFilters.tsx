import { useFilter } from "@/hooks/useFilter";
import type { SizeFilter, Product } from "@/types/product";
import { getValidFilter, getAvailableSizes } from "@/utils/catalog";
import styles from "./SizeFilters.module.css";

export function SizeFilters({ products }: { products: Product[] }) {
  const { filter, setFilter } = useFilter();
  const sizes = getAvailableSizes(products);
  if (sizes.length < 2) return null;

  const options: SizeFilter[] = ["all", ...sizes];
  const selected = getValidFilter(products, filter);

  return (
    <div className={styles.filters} role="group" aria-label="Filtrar por tamanho">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === selected}
          onClick={() => setFilter(option)}
        >
          {option === "all" ? "todas" : option}
        </button>
      ))}
    </div>
  );
}
