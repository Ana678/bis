import { expect, it } from "vitest";
import { createProduct } from "@/test/createProduct";
import { readBag, cleanBag } from "./bag";

const catalog = [createProduct({ id: "livre" }), createProduct({ id: "foi", sold: true })];
const findProduct = (id: string) => catalog.find((product) => product.id === id);

it("tira repetidas, vendidas e peças que não existem mais", () => {
  expect(cleanBag(["livre", "livre", "foi", "sumiu"], findProduct)).toEqual(["livre"]);
});

it("ignora dados estragados no navegador", () => {
  localStorage.setItem("ecologica:sacola", "{quebrado");
  expect(readBag()).toEqual([]);
  expect(cleanBag({ a: 1 }, findProduct)).toEqual([]);
});
