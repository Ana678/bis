import { describe, expect, it } from "vitest";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { createProduct } from "@/test/createProduct";
import { getValidFilter, getCategoryProducts, matchesFilter, getAvailableSizes } from "./catalog";
import { getPhotoUrl } from "./photos";

describe("filtro por tamanho", () => {
  it("usa o campo filtro quando o tamanho é em número", () => {
    const pants = createProduct({ size: "38", filter: ["P", "M"] });
    expect(matchesFilter(pants, "M")).toBe(true);
    expect(matchesFilter(pants, "G")).toBe(false);
  });

  it("mostra tamanho único em qualquer filtro, mas não o que está a confirmar", () => {
    expect(matchesFilter(createProduct({ size: "Único" }), "PP")).toBe(true);
    expect(matchesFilter(createProduct({ size: "" }), "PP")).toBe(false);
  });

  it("oferece só os tamanhos à venda, em ordem", () => {
    const products = [
      createProduct({ size: "M" }),
      createProduct({ size: "PP" }),
      createProduct({ size: "G", sold: true }),
    ];
    expect(getAvailableSizes(products)).toEqual(["PP", "M"]);
    expect(getValidFilter(products, "M")).toBe("M");
    expect(getValidFilter(products, "G")).toBe("all");
  });
});

it("deixa as vendidas no fim da arara", () => {
  const sold = createProduct({ id: "a", sold: true });
  const available = createProduct({ id: "b" });
  expect(getCategoryProducts([sold, available], "blusas")).toEqual([available, sold]);
});

describe("cadastro das peças", () => {
  it("não repete id", () => {
    expect(new Set(PRODUCTS.map(({ id }) => id)).size).toBe(PRODUCTS.length);
  });

  it("só usa categorias e fotos que existem", () => {
    const categories = CATEGORIES.map(({ id }) => id);
    for (const product of PRODUCTS) {
      expect(categories).toContain(product.category);
      for (const photo of product.photos) expect(getPhotoUrl(photo), photo).toBeDefined();
    }
  });
});
