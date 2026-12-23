import { useEffect, useState, type RefObject } from "react";

export function useIsScrollable(ref: RefObject<HTMLElement | null>) {
  const [isScrollable, setIsScrollable] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new ResizeObserver(() =>
      setIsScrollable(element.scrollWidth > element.clientWidth + 2),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);

  return isScrollable;
}
