import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";
import { classNames } from "@/utils/classNames";
import styles from "./Button.module.css";

export function Button({ className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={classNames(styles.button, className)} {...rest} />;
}

export function LinkButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className={styles.button}>
      {children}
    </Link>
  );
}

export function WhatsAppButton(props: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={styles.button} target="_blank" rel="noopener" {...props} />;
}

export function DisabledButton({ children }: { children: ReactNode }) {
  return <p className={classNames(styles.button, styles.disabled)}>{children}</p>;
}
