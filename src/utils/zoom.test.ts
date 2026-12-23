import { expect, it } from "vitest";
import { zoomAt, clampView, INITIAL_VIEW } from "./zoom";

const measurements = { photo: { width: 300, height: 400 }, stage: { width: 300, height: 600 } };

it("amplia mantendo parado o ponto tocado", () => {
  expect(zoomAt(INITIAL_VIEW, 2, { x: 50, y: -20 })).toEqual({ scale: 2, x: -50, y: 20 });
});

it("respeita o zoom mínimo e o máximo", () => {
  expect(zoomAt(INITIAL_VIEW, 9, { x: 0, y: 0 }).scale).toBe(4);
  expect(zoomAt({ scale: 2, x: 30, y: 30 }, 0.5, { x: 0, y: 0 })).toEqual(INITIAL_VIEW);
});

it("não deixa a foto ampliada sair da tela", () => {
  expect(clampView({ scale: 2, x: 999, y: -999 }, measurements)).toEqual({
    scale: 2,
    x: 150,
    y: -100,
  });
});
