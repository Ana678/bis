import styles from "./ProductCard.module.css";

export function Hanger() {
  return (
    <svg className={styles.hanger} viewBox="0 0 150 66" aria-hidden="true">
      <path d="M67 13c0-13 17-12 17-1 0 8-9 8-9 17M75 29C58 32 38 38 22 45M75 29c17 3 37 9 53 16M18 46h114" />
      <rect x="22" y="43" width="15" height="21" rx="4" />
      <rect x="113" y="43" width="15" height="21" rx="4" />
    </svg>
  );
}
