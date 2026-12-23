import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { focusHeading } from "@/utils/motion";

export function usePageChange() {
  const { pathname } = useLocation();
  const previous = useRef<string>(undefined);

  useLayoutEffect(() => {
    if (pathname !== "/") scrollTo({ top: 0, behavior: "instant" });
    if (previous.current !== undefined && previous.current !== pathname) focusHeading();
    previous.current = pathname;
  }, [pathname]);
}
