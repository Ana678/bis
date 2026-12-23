import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { App } from "@/App";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/utils/format";

const product = PRODUCTS.find(({ sold }) => !sold)!;

const open = (path = "/") =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

const title = (name: string) => screen.findByRole("heading", { level: 1, name: name });

describe("compra", () => {
  it("vai da vitrine ao pedido no WhatsApp", async () => {
    const user = userEvent.setup();
    open();

    await user.click(screen.getByRole("link", { name: new RegExp(product.name) }));
    await title(product.name);
    await user.click(screen.getByRole("button", { name: "colocar na sacola" }));

    expect(screen.getByRole("status")).toHaveTextContent("Está na sacola!");
    expect(screen.getByRole("link", { name: "Sacola, 1 peça" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "ver sacola" })).toHaveFocus();

    await user.click(screen.getByRole("link", { name: "ver sacola" }));
    const orderLink = screen.getByRole("link", { name: "chamar no WhatsApp" });
    expect(decodeURIComponent(orderLink.getAttribute("href")!)).toContain(
      `${product.name} (tamanho ${product.size}): ${formatPrice(product)}`,
    );

    await user.click(screen.getByRole("button", { name: `Tirar ${product.name} da sacola` }));
    expect(await title("sua sacola está vazia")).toHaveFocus();
  });

  it("lembra a sacola de uma visita anterior", () => {
    localStorage.setItem("ecologica:sacola", JSON.stringify([product.id, "peca-que-sumiu"]));
    open("/sacola");
    expect(screen.getByRole("link", { name: "Sacola, 1 peça" })).toBeInTheDocument();
  });
});

describe("endereços", () => {
  it("abre links no formato antigo", async () => {
    open(`/#/peca/${product.id}`);
    expect(await title(product.name)).toBeInTheDocument();
  });

  it.each(["/peca/nada", "/categoria/nada", "/nada"])("dá uma saída em %s", async (path) => {
    open(path);
    await title("essa peça não está mais aqui");
    expect(screen.getByRole("link", { name: "ver as peças" })).toBeInTheDocument();
  });
});

it("abre e fecha a ajuda, citando a peça que está na tela", async () => {
  const user = userEvent.setup();
  open(`/peca/${product.id}`);

  await user.click(screen.getByRole("button", { name: "Como funciona a compra?" }));
  const dialog = screen.getByRole("dialog", { name: "como funciona" });
  const contactLink = within(dialog).getByRole("link", { name: "falar no WhatsApp" });
  expect(decodeURIComponent(contactLink.getAttribute("href")!)).toContain(product.name);

  await user.click(within(dialog).getByRole("button", { name: "Fechar" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

it("marca a peça vendida e esconde o preço", async () => {
  const soldOut = PRODUCTS.find(({ sold }) => sold)!;
  open(`/peca/${soldOut.id}`);

  await title(soldOut.name);
  expect(screen.getAllByText("vendida")).not.toHaveLength(0);
  expect(screen.queryByRole("button", { name: "colocar na sacola" })).not.toBeInTheDocument();
  expect(screen.queryByText(formatPrice(soldOut))).not.toBeInTheDocument();
});
