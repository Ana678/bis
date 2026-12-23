import { useRef, type RefObject } from "react";
import { ProductCard } from "@/components/ProductCard/ProductCard";
import { useHasAppeared } from "@/hooks/useHasAppeared";
import type { CategoryId, Product } from "@/types/product";
import styles from "./ProductList.module.css";

interface Props {
  products: Product[];
  variant: "rack" | "grid";
  category: CategoryId;
  ref?: RefObject<HTMLUListElement | null>;
}

export function ProductList({ products, variant, category, ref }: Props) {
  const ownRef = useRef<HTMLUListElement>(null);
  const list = ref ?? ownRef;
  const appeared = useHasAppeared(list);

  return (
    <ul ref={list} className={styles[variant]} data-category={category} data-appeared={appeared}>
      {products.map((product, order) => (
        <ProductCard key={product.id} product={product} order={order} />
      ))}
    </ul>
  );
}
