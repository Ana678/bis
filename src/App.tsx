import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Layout } from "@/components/Layout/Layout";
import { BagProvider } from "@/contexts/BagProvider";
import { FilterProvider } from "@/contexts/FilterProvider";
import { HelpProvider } from "@/contexts/HelpProvider";
import { ToastProvider } from "@/contexts/ToastProvider";
import { Bag } from "@/pages/Bag/Bag";
import { Category } from "@/pages/Category/Category";
import { NotFound } from "@/pages/NotFound/NotFound";
import { ProductPage } from "@/pages/ProductPage/ProductPage";
import { Storefront } from "@/pages/Storefront/Storefront";

export function App() {
  const { hash } = useLocation();

  if (hash.startsWith("#/")) return <Navigate to={hash.slice(1)} replace />;

  return (
    <BagProvider>
      <FilterProvider>
        <ToastProvider>
          <HelpProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route index element={<Storefront />} />
                <Route path="categoria/:id" element={<Category />} />
                <Route path="peca/:id" element={<ProductPage />} />
                <Route path="sacola" element={<Bag />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </HelpProvider>
        </ToastProvider>
      </FilterProvider>
    </BagProvider>
  );
}
