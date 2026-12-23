import { useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { BackLink } from "@/components/BackLink/BackLink";
import { Gallery } from "@/components/Gallery/Gallery";
import { Page } from "@/components/Page/Page";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { NotFound } from "@/pages/NotFound/NotFound";
import type { Product } from "@/types/product";
import { findProduct } from "@/utils/catalog";
import { flyToBag } from "@/utils/motion";
import { BagAction } from "./BagAction";
import { ProductInfo } from "./ProductInfo";
import styles from "./ProductPage.module.css";

export function ProductPage() {
  const product = findProduct(useParams().id);

  return product ? <ProductDetails key={product.id} product={product} /> : <NotFound />;
}

function ProductDetails({ product }: { product: Product }) {
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  useDocumentTitle(product.name);

  return (
    <Page fadeOnly>
      <div className={styles.product}>
        <div className={styles.back}>
          <BackLink>voltar para a arara</BackLink>
        </div>
        <Gallery
          name={product.name}
          photos={product.photos}
          current={currentPhoto}
          onPhotoChange={setCurrentPhoto}
          track={track}
        />
        <div className={styles.info}>
          <ProductInfo product={product} />
          <BagAction
            product={product}
            onAdd={() => flyToBag(track.current?.querySelectorAll("img")[currentPhoto])}
          />
        </div>
      </div>
    </Page>
  );
}
