import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo/Logo";
import { useBag } from "@/hooks/useBag";
import { useHelp } from "@/hooks/useHelp";
import { classNames } from "@/utils/classNames";
import { BAG_BUTTON_ID } from "@/utils/motion";
import styles from "./Header.module.css";

export function Header() {
  const openHelp = useHelp();
  const count = useBag().products.length;

  return (
    <header className={classNames("paper", styles.header)}>
      <Logo />
      <button type="button" className={styles.help} onClick={openHelp}>
        como funciona
      </button>
      <Link
        id={BAG_BUTTON_ID}
        to="/sacola"
        className={classNames(styles.bag, count > 0 && styles.filled)}
        aria-label={`Sacola, ${count} ${count === 1 ? "peça" : "peças"}`}
      >
        <ShoppingCart size={18} aria-hidden />
        <span>{count}</span>
      </Link>
    </header>
  );
}
