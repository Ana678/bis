import { ToastContext } from "@/contexts/ToastContext";
import { useRequiredContext } from "@/hooks/useRequiredContext";

export const useToast = () => useRequiredContext(ToastContext, "useToast");
