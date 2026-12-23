import styles from "./HowToBuy.module.css";

export function HowToBuy() {
  return (
    <section className={styles.howTo} aria-labelledby="how-to-title">
      <h2 id="how-to-title">como comprar</h2>
      <ol>
        <li>
          <strong>Escolha</strong> Abra a peça para ver as fotos e o tamanho de perto.
        </li>
        <li>
          <strong>Coloque na sacola</strong> Pode juntar quantas peças quiser.
        </li>
        <li>
          <strong>Chame no WhatsApp</strong> O pedido vai pronto. Pagamento e entrega são combinados
          por lá.
        </li>
      </ol>
    </section>
  );
}
