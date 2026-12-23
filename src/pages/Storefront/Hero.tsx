import type { CSSProperties } from "react";
import bagCat from "@/assets/images/gato-sacola.webp";
import { HelpButton } from "@/components/HelpButton/HelpButton";
import styles from "./Hero.module.css";

const HEADLINE = "roupa boa merece bis".split(" ");

export function Hero() {
  return (
    <section className={styles.hero}>
      <svg
        className={styles.wave}
        viewBox="0 0 360 290"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 26C40-2 90 4 130 16S230 30 270 10 340 0 360 12V256C330 290 290 292 250 274S170 258 130 280 40 310 0 278Z" />
      </svg>
      <div className={styles.content}>
        <div>
          <h1 tabIndex={-1}>
            {HEADLINE.flatMap((word, i) => [
              <span key={word} style={{ "--order": i } as CSSProperties}>
                {word}
              </span>,
              " ",
            ])}
          </h1>
          <p>Peças únicas de segunda mão, prontas para sair de novo.</p>
          <div className={styles.help}>
            <HelpButton>como funciona?</HelpButton>
          </div>
        </div>
        <div className={styles.cat}>
          <svg viewBox="0 0 200 220" preserveAspectRatio="none" aria-hidden="true">
            <path d="M196 24C158-8 74-6 34 38S-12 120 14 164 110 236 164 206 214 150 200 110 226 52 196 24Z" />
          </svg>
          <img
            src={bagCat}
            alt="Gatinho laranja de óculos escuros segurando uma sacola de compras"
            width="673"
            height="1079"
          />
        </div>
      </div>
    </section>
  );
}
