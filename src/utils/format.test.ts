import { describe, expect, it } from "vitest";
import { createProduct } from "@/test/createProduct";
import { formatPrice, formatCurrency, formatSize, formatTotal } from "./format";

const unpriced = createProduct({ price: null });

describe("formato", () => {
  it("só mostra centavos quando existem", () => {
    expect(formatCurrency(25)).toBe("R$ 25");
    expect(formatCurrency(12.5)).toBe("R$ 12,50");
  });

  it("troca dados que faltam por um texto", () => {
    expect(formatPrice(unpriced)).toBe("consulte");
    expect(formatSize(createProduct({ size: "" }))).toBe("a confirmar");
  });

  it("soma o total com desconto e avisa quando falta algum preço", () => {
    const products = [createProduct({ price: 10 }), createProduct({ price: 15 })];
    expect(formatTotal(products)).toBe("R$ 23,75");
    expect(formatTotal([...products, unpriced])).toBe("R$ 22,50 + a consultar");
    expect(formatTotal([unpriced])).toBe("a consultar");
  });
});
