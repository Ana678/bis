import { useRef } from "react";
import { Rack } from "@/components/Rack/Rack";
import { SizeFilters } from "@/components/SizeFilters/SizeFilters";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useFilter } from "@/hooks/useFilter";
import { useStorefrontMemory } from "@/hooks/useStorefrontMemory";
import { getValidFilter, getCategoryProducts } from "@/utils/catalog";
import { Hero } from "./Hero";
import { HowToBuy } from "./HowToBuy";

export function Storefront() {
  const storefront = useRef<HTMLDivElement>(null);
  const filter = getValidFilter(PRODUCTS, useFilter().filter);

  useDocumentTitle();
  useStorefrontMemory(storefront);

  const racks = CATEGORIES.map((category) => ({
    category,
    products: getCategoryProducts(PRODUCTS, category.id, filter),
  })).filter(({ products }) => products.length > 0);

  return (
    <div ref={storefront}>
      <Hero />
      <SizeFilters products={PRODUCTS} />
      <div key={filter}>
        {racks.map(({ category, products }) => (
          <Rack key={category.id} category={category} products={products} />
        ))}
      </div>
      <HowToBuy />
    </div>
  );
}
