import { HelpContext } from "@/contexts/HelpContext";
import { useRequiredContext } from "@/hooks/useRequiredContext";

export const useHelp = () => useRequiredContext(HelpContext, "useHelp");
