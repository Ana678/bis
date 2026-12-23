import { useEffect } from "react";
import { STORE } from "@/data/store";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${STORE.name}` : STORE.name;
  }, [title]);
}
