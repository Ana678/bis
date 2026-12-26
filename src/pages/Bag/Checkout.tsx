import phoneCat from "@/assets/images/gato-celular.webp";
import { WhatsAppButton } from "@/components/Button/Button";
import { HelpButton } from "@/components/HelpButton/HelpButton";
import type { Product } from "@/types/product";
import { getOrderLink } from "@/utils/whatsapp";
import styles from "./Checkout.module.css";

export function Checkout({ products }: { products: Product[] }) {
  return (
    <section className={styles.checkout}>
      <div className={styles.cat}>
        <img
          src={phoneCat}
          alt="Gatinho laranja de óculos escuros ao telefone, cheio de sacolas"
          width="956"
          height="857"
        />
      </div>
      <div className={styles.text}>
        <p>
          Seu pedido vai pronto para o WhatsApp. Lá a gente confirma se a peça ainda está disponível
          e combina pagamento e entrega.
        </p>
        <p>
          <strong>Reservas mediante pagamento.</strong>
        </p>
        <WhatsAppButton href={getOrderLink(products)}>chamar no WhatsApp</WhatsAppButton>
        <div className={styles.help}>
          <HelpButton>como funciona a compra?</HelpButton>
        </div>
      </div>
    </section>
  );
}
