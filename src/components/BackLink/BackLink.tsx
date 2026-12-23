import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import styles from "./BackLink.module.css";

export function BackLink({ children }: { children: string }) {
  return (
    <Link to="/" className={styles.back}>
      <ArrowLeft size={18} aria-hidden />
      {children}
    </Link>
  );
}
