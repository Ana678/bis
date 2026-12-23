import { X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import phoneCat from "@/assets/images/gato-celular.webp";
import { WhatsAppButton } from "@/components/Button/Button";
import { useDialog } from "@/hooks/useDialog";
import type { Product } from "@/types/product";
import { getContactLink } from "@/utils/whatsapp";
import styles from "./HelpModal.module.css";
import { STEPS } from "./steps";

interface Props {
  product?: Product;
  onDismiss: () => void;
}

export function HelpModal({ product, onDismiss }: Props) {
  const { ref, close, onClose, closeOnBackdrop } = useDialog(onDismiss);
  const title = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => title.current?.focus(), []);

  return (
    <dialog
      ref={ref}
      className={styles.help}
      aria-labelledby="help-title"
      onClose={onClose}
      onClick={closeOnBackdrop}
    >
      <div className={styles.header}>
        <h2 id="help-title" ref={title} tabIndex={-1}>
          como funciona
        </h2>
        <img src={phoneCat} alt="" width="956" height="857" />
        <button type="button" className={styles.close} aria-label="Fechar" onClick={close}>
          <X size={20} strokeWidth={2.5} aria-hidden />
        </button>
      </div>

      <div className={styles.body}>
        <p>
          Aqui você escolhe as peças, e a compra é fechada em uma conversa no WhatsApp.{" "}
          <strong>Nada é cobrado no site.</strong>
        </p>
        <ol>
          {STEPS.map(({ title, text }) => (
            <li key={title}>
              <strong>{title}</strong> {text}
            </li>
          ))}
        </ol>
        <p className={styles.note}>
          <strong>Cada peça é única.</strong> Estar na sacola não reserva: ela só fica garantida
          quando a gente confirma na conversa.
        </p>
      </div>

      <div className={styles.footer}>
        <p>Dúvidas? Quer comprar direto?</p>
        <WhatsAppButton href={getContactLink(product)}>falar no WhatsApp</WhatsAppButton>
      </div>
    </dialog>
  );
}
