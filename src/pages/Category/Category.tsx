import { useParams } from "react-router-dom";
import { BackLink } from "@/components/BackLink/BackLink";
import { Page } from "@/components/Page/Page";
import { ProductList } from "@/components/ProductList/ProductList";
import { SizeFilters } from "@/components/SizeFilters/SizeFilters";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useFilter } from "@/hooks/useFilter";
import { NotFound } from "@/pages/NotFound/NotFound";
import type { Category as CategoryType } from "@/types/product";
import { getValidFilter, getCategoryProducts } from "@/utils/catalog";
import styles from "./Category.module.css";

export function Category() {
  const { id } = useParams();
  const category = CATEGORIES.find((item) => item.id === id);

  return category ? <CategoryGrid category={category} /> : <NotFound />;
}

function CategoryGrid({ category }: { category: CategoryType }) {
  const allProducts = getCategoryProducts(PRODUCTS, category.id);
  const filter = getValidFilter(allProducts, useFilter().filter);
  const products = getCategoryProducts(allProducts, category.id, filter);

  useDocumentTitle(category.name);

  return (
    <>
      <Page>
        <BackLink>todas as araras</BackLink>
        <h1 tabIndex={-1}>{category.name}</h1>
      </Page>
      <SizeFilters products={allProducts} />
      {products.length > 0 ? (
        <ProductList key={filter} variant="grid" category={category.id} products={products} />
      ) : (
        <p className={styles.empty}>Esta arara está vazia por enquanto.</p>
      )}
    </>
  );
}
