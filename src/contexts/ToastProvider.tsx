import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Toast } from "@/components/Toast/Toast";
import { ToastContext } from "@/contexts/ToastContext";

const DURATION = 2600;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [text, setText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const timer = useRef<number>(undefined);

  const showToast = useCallback((newText: string) => {
    setText(newText);
    setIsVisible(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setIsVisible(false), DURATION);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ToastContext value={showToast}>
      {children}
      <Toast text={text} isVisible={isVisible} />
    </ToastContext>
  );
}
