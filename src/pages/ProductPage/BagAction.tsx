import { useRef } from "react";
import { flushSync } from "react-dom";
import { Button, LinkButton, DisabledButton } from "@/components/Button/Button";
import { useBag } from "@/hooks/useBag";
import { useToast } from "@/hooks/useToast";
import type { Product } from "@/types/product";
import styles from "./BagAction.module.css";

export function BagAction({ product, onAdd }: { product: Product; onAdd?: () => void }) {
  const { has, add } = useBag();
  const showToast = useToast();
  const action = useRef<HTMLDivElement>(null);

  function addToBag() {
    onAdd?.();
    flushSync(() => add(product.id));
    action.current?.querySelector("a")?.focus();
    showToast("Está na sacola!");
  }

  return (
    <div ref={action} className={styles.action}>
      {product.sold ? (
        <DisabledButton>vendida</DisabledButton>
      ) : has(product.id) ? (
        <LinkButton to="/sacola">ver sacola</LinkButton>
      ) : (
        <Button onClick={addToBag}>colocar na sacola</Button>
      )}
    </div>
  );
}
