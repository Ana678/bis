import { describe, expect, it } from "vitest";
import { createProduct } from "@/test/createProduct";
import { getNextTier, getSummary } from "./discount";

const TIERS = [
  { count: 2, percent: 5 },
  { count: 3, percent: 10 },
  { count: 4, percent: 15 },
];

const createBag = (count: number, price: number | null = 15) =>
  Array.from({ length: count }, () => createProduct({ price }));

describe("promoção", () => {
  it.each([
    [1, 0, 0, 15],
    [2, 5, 1.5, 28.5],
    [3, 10, 4.5, 40.5],
    [4, 15, 9, 51],
    [6, 15, 13.5, 76.5],
  ])("com %i peças dá %i%%", (count, percent, discount, total) => {
    expect(getSummary(createBag(count), TIERS)).toMatchObject({ percent, discount, total });
  });

  it("conta a peça sem preço, mas só desconta das que têm", () => {
    const products = [...createBag(1, 20), ...createBag(1, null)];
    expect(getSummary(products, TIERS)).toEqual({
      subtotal: 20,
      percent: 5,
      discount: 1,
      total: 19,
    });
  });

  it("não desconta nada sem promoção", () => {
    expect(getSummary(createBag(4), [])).toMatchObject({ percent: 0, total: 60 });
    expect(getNextTier(1, [])).toBeUndefined();
  });

  it("diz quanto falta para o próximo desconto", () => {
    expect(getNextTier(1, TIERS)).toEqual({ missing: 1, percent: 5 });
    expect(getNextTier(3, TIERS)).toEqual({ missing: 1, percent: 15 });
    expect(getNextTier(4, TIERS)).toBeUndefined();
  });
});
