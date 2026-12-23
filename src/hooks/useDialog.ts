import { useLayoutEffect, useRef, type MouseEvent } from "react";

export function useDialog(onDismiss: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return {
    ref,
    close: () => ref.current?.close(),
    onClose: () => {
      if (!ref.current?.open) onDismiss();
    },
    closeOnBackdrop: (event: MouseEvent) => {
      if (event.target === event.currentTarget) ref.current?.close();
    },
  };
}
