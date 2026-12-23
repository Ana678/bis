import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import type { Product } from "@/types/product";
import { classNames } from "@/utils/classNames";
import { formatPrice, formatSize } from "@/utils/format";
import { getPhotoUrl } from "@/utils/photos";
import { Hanger } from "./Hanger";
import styles from "./ProductCard.module.css";

const MAX_ORDER = 6;

export function ProductCard({ product, order }: { product: Product; order: number }) {
  return (
    <li
      className={classNames(styles.card, product.sold && styles.sold)}
      style={{ "--order": order % MAX_ORDER } as CSSProperties}
    >
      <Link to={`/peca/${product.id}`}>
        <span className={styles.swing}>
          <Hanger />
          <span className={styles.photoFrame}>
            <img
              src={getPhotoUrl(product.photos[0])}
              alt=""
              style={{ objectPosition: product.focalPoint || "50% 50%" }}
              loading="lazy"
              width="1024"
              height="1280"
            />
            <span className={styles.tag}>{product.sold ? "vendida" : formatPrice(product)}</span>
          </span>
        </span>
        <strong>{product.name}</strong>
        <span className={styles.size}>Tamanho {formatSize(product)}</span>
      </Link>
    </li>
  );
}
