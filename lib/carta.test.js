import { describe, it, expect } from "vitest";
import { validarPlato, agruparPorCategoria } from "./carta";

describe("validarPlato", () => {
  const bueno = { nombre: "Bravas", categoria: "Tapas", precio: 5.5 };

  it("acepta un plato correcto, también con el precio como texto del formulario", () => {
    expect(validarPlato(bueno)).toBeNull();
    expect(validarPlato({ ...bueno, precio: "5.5" })).toBeNull();
    expect(validarPlato({ ...bueno, precio: "5,5" })).toBeNull(); // en España se escribe con coma
  });

  it("rechaza un nombre hecho solo de espacios", () => {
    expect(validarPlato({ ...bueno, nombre: "   " })).toMatch(/nombre/);
  });

  it("rechaza precio 0, negativo, vacío o que no es número", () => {
    for (const precio of [0, -2, "", "gratis"]) {
      expect(validarPlato({ ...bueno, precio })).toMatch(/precio/);
    }
  });

  it("rechaza una categoría que no está en la carta (y distingue mayúsculas)", () => {
    expect(validarPlato({ ...bueno, categoria: "tapas" })).toMatch(/categoría/);
  });
});

describe("agruparPorCategoria", () => {
  it("respeta el orden de la carta aunque los platos vengan desordenados", () => {
    const platos = [
      { nombre: "Caña", categoria: "Bebidas" },
      { nombre: "Bravas", categoria: "Tapas" },
    ];
    const grupos = agruparPorCategoria(platos).map((g) => g.categoria);
    expect(grupos).toEqual(["Tapas", "Bebidas"]);
  });

  it("con la carta vacía no devuelve categorías vacías", () => {
    expect(agruparPorCategoria([])).toEqual([]);
  });
});
