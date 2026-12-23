import { flushSync } from "react-dom";
import { BackLink } from "@/components/BackLink/BackLink";
import { EmptyPage } from "@/components/EmptyPage/EmptyPage";
import { Page } from "@/components/Page/Page";
import { useBag } from "@/hooks/useBag";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useToast } from "@/hooks/useToast";
import { formatTotal } from "@/utils/format";
import { focusHeading } from "@/utils/motion";
import styles from "./Bag.module.css";
import { BagItem } from "./BagItem";
import { Checkout } from "./Checkout";

export function Bag() {
  const { products, remove } = useBag();
  const showToast = useToast();

  useDocumentTitle("sacola");

  function removeProduct(id: string) {
    flushSync(() => remove(id));
    focusHeading();
    showToast("Peça tirada da sacola.");
  }

  if (!products.length) {
    return (
      <EmptyPage title="sua sacola está vazia" text="Tem uma arara inteira esperando por você." />
    );
  }

  return (
    <Page>
      <div className={styles.bag}>
        <div>
          <BackLink>continuar olhando</BackLink>
          <h1 tabIndex={-1}>sua sacola</h1>
          <ul className={styles.items}>
            {products.map((product) => (
              <BagItem
                key={product.id}
                product={product}
                onRemove={() => removeProduct(product.id)}
              />
            ))}
          </ul>
          <p className={styles.total}>
            <span>total</span>
            <span>{formatTotal(products)}</span>
          </p>
        </div>
        <Checkout products={products} />
      </div>
    </Page>
  );
}
