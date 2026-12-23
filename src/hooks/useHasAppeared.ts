import { useEffect, useState, type RefObject } from "react";

export function useHasAppeared(ref: RefObject<HTMLElement | null>) {
  const [hasAppeared, setHasAppeared] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([target]) => {
        if (!target.isIntersecting) return;
        observer.disconnect();
        setHasAppeared(true);
      },
      { threshold: 0.15 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref]);

  return hasAppeared;
}
