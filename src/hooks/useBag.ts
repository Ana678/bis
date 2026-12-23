import { BagContext } from "@/contexts/BagContext";
import { useRequiredContext } from "@/hooks/useRequiredContext";

export const useBag = () => useRequiredContext(BagContext, "useBag");
