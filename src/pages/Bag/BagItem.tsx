import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import type { Product } from "@/types/product";
import { formatPrice, formatSize } from "@/utils/format";
import { getPhotoUrl } from "@/utils/photos";
import styles from "./BagItem.module.css";

export function BagItem({ product, onRemove }: { product: Product; onRemove: () => void }) {
  const page = `/peca/${product.id}`;

  return (
    <li className={styles.item}>
      <Link to={page} tabIndex={-1} aria-hidden="true">
        <img
          src={getPhotoUrl(product.photos[0])}
          alt=""
          style={{ objectPosition: product.focalPoint || "50% 50%" }}
          width="1024"
          height="1280"
        />
      </Link>
      <div>
        <Link to={page}>
          <strong>{product.name}</strong>
        </Link>
        <span className={styles.size}>Tamanho {formatSize(product)}</span>
        <button type="button" aria-label={`Tirar ${product.name} da sacola`} onClick={onRemove}>
          <Trash2 size={16} aria-hidden />
          <span>tirar</span>
        </button>
      </div>
      <b>{formatPrice(product)}</b>
    </li>
  );
}
