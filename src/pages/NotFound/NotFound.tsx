import { EmptyPage } from "@/components/EmptyPage/EmptyPage";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

export function NotFound() {
  useDocumentTitle("não encontrada");

  return (
    <EmptyPage
      title="essa peça não está mais aqui"
      text="Ela pode ter saído da arara, mas tem outras esperando."
    />
  );
}
