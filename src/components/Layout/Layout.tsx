import { Outlet } from "react-router-dom";
import { Header } from "@/components/Header/Header";
import { usePageChange } from "@/hooks/usePageChange";

export function Layout() {
  usePageChange();

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
}
