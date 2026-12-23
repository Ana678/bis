import type { Product } from "@/types/product";

export const createProduct = (details: Partial<Product> = {}): Product => ({
  id: "blusa",
  name: "Blusa",
  category: "blusas",
  size: "P",
  price: 10,
  photos: ["blusa.webp"],
  sold: false,
  ...details,
});
