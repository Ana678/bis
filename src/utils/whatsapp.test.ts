import { expect, it } from "vitest";
import { createProduct } from "@/test/createProduct";
import { getContactLink, getOrderLink } from "./whatsapp";

const getText = (link: string) => new URL(link).searchParams.get("text");

it("monta o pedido com peças, links e total", () => {
  const products = [
    createProduct({ id: "saia", name: "Saia", price: 10 }),
    createProduct({ id: "bolsa", name: "Bolsa", size: "Único", price: null }),
  ];
  const link = getOrderLink(products, "https://loja.com");

  expect(link).toMatch(/^https:\/\/wa\.me\/5584998422170\?text=/);
  expect(getText(link)).toBe(
    [
      "Oi! Vim pelo site do bis brechó e quero estas peças:",
      "",
      "• Saia (tamanho P): R$ 10",
      "https://loja.com/peca/saia",
      "• Bolsa (tamanho Único): preço a consultar",
      "https://loja.com/peca/bolsa",
      "",
      "Subtotal: R$ 10",
      "Desconto de 5% (2 peças): -R$ 0,50",
      "Total: R$ 9,50 + a consultar",
      "",
      "Ainda estão disponíveis?",
    ].join("\n"),
  );
});

it("cita a peça no contato direto", () => {
  expect(getText(getContactLink(createProduct({ name: "Saia" })))).toContain(
    'a peça "Saia" (tamanho P)',
  );
  expect(getText(getContactLink())).toBe(
    "Oi! Estou no site do bis brechó e queria falar com vocês.",
  );
});
