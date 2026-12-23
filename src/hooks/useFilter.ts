import { FilterContext } from "@/contexts/FilterContext";
import { useRequiredContext } from "@/hooks/useRequiredContext";

export const useFilter = () => useRequiredContext(FilterContext, "useFilter");
