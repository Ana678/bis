import type { ReactNode } from "react";
import { classNames } from "@/utils/classNames";
import styles from "./Page.module.css";

interface Props {
  children: ReactNode;
  fadeOnly?: boolean;
}

export function Page({ children, fadeOnly }: Props) {
  return (
    <div className={classNames(styles.page, fadeOnly ? styles.fade : styles.slide)}>{children}</div>
  );
}
