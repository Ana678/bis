import type { Product } from "@/types/product";

const STORAGE_KEY = "ecologica:sacola";

export function cleanBag(ids: unknown, findProduct: (id: string) => Product | undefined): string[] {
  if (!Array.isArray(ids)) return [];
  return [...new Set<string>(ids)].filter((id) => {
    const product = findProduct(id);
    return product && !product.sold;
  });
}

export function readBag(): unknown {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveBag(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    return;
  }
}

export function onOtherTabChange(onChange: () => void) {
  const listen = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onChange();
  };
  addEventListener("storage", listen);
  return () => removeEventListener("storage", listen);
}
