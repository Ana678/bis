import type { Product } from "@/types/product";
import { classNames } from "@/utils/classNames";
import { getNextTier, getSummary } from "@/utils/discount";
import { formatCurrency, formatTotal } from "@/utils/format";
import styles from "./Summary.module.css";

export function Summary({ products }: { products: Product[] }) {
  const { subtotal, percent, discount } = getSummary(products);
  const next = getNextTier(products.length);

  return (
    <div className={styles.summary}>
      {discount > 0 && (
        <>
          <p className={styles.line}>
            <span>subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </p>
          <p className={classNames(styles.line, styles.discount)}>
            <span>desconto de {percent}%</span>
            <span>-{formatCurrency(discount)}</span>
          </p>
        </>
      )}
      <p className={styles.total}>
        <span>total</span>
        <span>{formatTotal(products)}</span>
      </p>
      {next && (
        <p className={styles.next}>
          Leve mais {next.missing} {next.missing === 1 ? "peça" : "peças"} e ganhe {next.percent}% de
          desconto
        </p>
      )}
    </div>
  );
}
