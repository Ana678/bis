import { useHelp } from "@/hooks/useHelp";
import styles from "./HelpButton.module.css";

export function HelpButton({ children }: { children: string }) {
  const open = useHelp();

  return (
    <button type="button" className={styles.help} onClick={open}>
      {children}
    </button>
  );
}
