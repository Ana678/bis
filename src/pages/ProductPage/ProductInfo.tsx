import { HelpButton } from "@/components/HelpButton/HelpButton";
import { STORE } from "@/data/store";
import type { Product } from "@/types/product";
import { classNames } from "@/utils/classNames";
import { formatPrice, formatSize } from "@/utils/format";
import styles from "./ProductInfo.module.css";

const getRows = (product: Product) =>
  [
    { name: "Tamanho", value: formatSize(product) },
    { name: "Medidas", value: product.measurements },
    {
      name: "Modelo",
      value: product.category === "acessorios" || product.hideModel ? "" : STORE.modelMeasurements,
    },
    { name: "Material", value: product.fabric },
    { name: "Estado", value: product.condition },
  ].filter(({ value }) => value);

export function ProductInfo({ product }: { product: Product }) {
  return (
    <>
      <h1 tabIndex={-1}>{product.name}</h1>
      <p className={classNames(styles.price, product.sold && styles.sold)}>
        {product.sold ? "vendida" : formatPrice(product)}
      </p>
      <dl className={styles.details}>
        {getRows(product).map(({ name, value }) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className={styles.note}>
        Peça única. Pagamento e entrega são combinados pelo WhatsApp.{" "}
        <HelpButton>Como funciona a compra?</HelpButton>
      </p>
    </>
  );
}
