import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router-dom";
import { ProductList } from "@/components/ProductList/ProductList";
import { useIsScrollable } from "@/hooks/useIsScrollable";
import type { Category, Product } from "@/types/product";
import styles from "./Rack.module.css";

const SCROLL_RATIO = 0.8;

export function Rack({ category, products }: { category: Category; products: Product[] }) {
  const list = useRef<HTMLUListElement>(null);
  const isScrollable = useIsScrollable(list);
  const headingId = `title-${category.id}`;

  const scrollRack = (direction: 1 | -1) =>
    list.current?.scrollBy({ left: direction * list.current.clientWidth * SCROLL_RATIO });

  return (
    <section className={styles.rack} aria-labelledby={headingId}>
      <div className={styles.header}>
        <h2 id={headingId}>{category.name}</h2>
        <span className={styles.arrows} hidden={!isScrollable}>
          <button
            type="button"
            aria-label={`Voltar em ${category.name}`}
            onClick={() => scrollRack(-1)}
          >
            <ArrowLeft size={15} aria-hidden />
          </button>
          <button
            type="button"
            aria-label={`Avançar em ${category.name}`}
            onClick={() => scrollRack(1)}
          >
            <ArrowRight size={15} aria-hidden />
          </button>
        </span>
        <Link to={`/categoria/${category.id}`} aria-label={`Ver todas: ${category.name}`}>
          ver todas
        </Link>
      </div>
      <div className={styles.track}>
        <ProductList ref={list} variant="rack" category={category.id} products={products} />
      </div>
    </section>
  );
}
