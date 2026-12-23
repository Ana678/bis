import { classNames } from "@/utils/classNames";
import styles from "./Toast.module.css";

export function Toast({ text, isVisible }: { text: string; isVisible: boolean }) {
  return (
    <p className={classNames(styles.toast, isVisible && styles.visible)} role="status">
      {text}
    </p>
  );
}
