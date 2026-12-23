import { LinkButton } from "@/components/Button/Button";
import { Page } from "@/components/Page/Page";
import styles from "./EmptyPage.module.css";

export function EmptyPage({ title, text }: { title: string; text: string }) {
  return (
    <Page>
      <div className={styles.empty}>
        <h1 tabIndex={-1}>{title}</h1>
        <p>{text}</p>
        <div className={styles.action}>
          <LinkButton to="/">ver as peças</LinkButton>
        </div>
      </div>
    </Page>
  );
}
