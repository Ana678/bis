import type { MouseEvent } from "react";
import { Link, useLocation } from "react-router-dom";
import { STORE } from "@/data/store";
import { forgetStorefront } from "@/hooks/useStorefrontMemory";
import { getScrollBehavior } from "@/utils/motion";
import styles from "./Logo.module.css";

export function Logo() {
  const { pathname } = useLocation();

  function goToTop(event: MouseEvent) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    forgetStorefront();
    if (pathname !== "/") return;
    event.preventDefault();
    scrollTo({ top: 0, behavior: getScrollBehavior() });
  }

  return (
    <Link to="/" className={styles.logo} onClick={goToTop}>
      <svg viewBox="0 0 104 52" aria-hidden="true">
        <path d="M44 11c0-10 16-10 16 0 0 7-8 7-8 14M52 25 8 45q-4 5 3 5h82q7 0 3-5z" />
      </svg>
      <span>{STORE.name}</span>
    </Link>
  );
}
