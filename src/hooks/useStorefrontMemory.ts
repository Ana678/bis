import { useLayoutEffect, type RefObject } from "react";

const createMemory = () => ({ scrollY: 0, rackOffsets: new Map<string, number>() });

let memory = createMemory();

export const forgetStorefront = () => {
  memory = createMemory();
};

export function useStorefrontMemory(storefront: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const racks = [...(storefront.current?.querySelectorAll<HTMLElement>("[data-category]") ?? [])];
    const getCategory = (rack: HTMLElement) => rack.dataset.category ?? "";

    racks.forEach((rack) =>
      rack.scrollTo({ left: memory.rackOffsets.get(getCategory(rack)) ?? 0, behavior: "instant" }),
    );
    scrollTo({ top: memory.scrollY, behavior: "instant" });

    const element = storefront.current;
    return () => {
      memory = createMemory();
      memory.scrollY = scrollY;
      element?.querySelectorAll<HTMLElement>("[data-category]").forEach((rack) => {
        memory.rackOffsets.set(getCategory(rack), rack.scrollLeft);
      });
    };
  }, [storefront]);
}
