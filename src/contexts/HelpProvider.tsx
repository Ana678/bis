import { useCallback, useState, type ReactNode } from "react";
import { matchPath, useLocation } from "react-router-dom";
import { HelpModal } from "@/components/HelpModal/HelpModal";
import { HelpContext } from "@/contexts/HelpContext";
import { findProduct } from "@/utils/catalog";

export function HelpProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [openedAt, setOpenedAt] = useState<string | null>(null);

  const open = useCallback(() => setOpenedAt(pathname), [pathname]);
  const close = useCallback(() => setOpenedAt(null), []);

  const isOpen = openedAt === pathname;
  const product = findProduct(matchPath("/peca/:id", pathname)?.params.id);

  return (
    <HelpContext value={open}>
      {children}
      {isOpen && <HelpModal product={product} onDismiss={close} />}
    </HelpContext>
  );
}
