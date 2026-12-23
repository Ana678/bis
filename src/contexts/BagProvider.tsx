import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { BagContext } from "@/contexts/BagContext";
import { onOtherTabChange, saveBag, readBag, cleanBag } from "@/utils/bag";
import { findProduct } from "@/utils/catalog";

const getSavedBag = () => cleanBag(readBag(), findProduct);

export function BagProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState(getSavedBag);

  useEffect(() => saveBag(ids), [ids]);
  useEffect(() => onOtherTabChange(() => setIds(getSavedBag())), []);

  const add = useCallback(
    (id: string) => setIds((currentIds) => cleanBag([...currentIds, id], findProduct)),
    [],
  );
  const remove = useCallback(
    (id: string) => setIds((currentIds) => currentIds.filter((current) => current !== id)),
    [],
  );

  const value = useMemo(
    () => ({
      products: ids.flatMap((id) => findProduct(id) ?? []),
      has: (id: string) => ids.includes(id),
      add,
      remove,
    }),
    [ids, add, remove],
  );

  return <BagContext value={value}>{children}</BagContext>;
}
