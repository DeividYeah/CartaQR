import { describe, it, expect } from "vitest";
import { validarPlato, agruparPorCategoria, precioCroquetas, nombreFormato } from "./carta";

describe("validarPlato", () => {
  const bueno = { nombre: "Gilda de anchoa", categoria: "Gildas", precio: 2.5 };

  it("acepta el precio con punto o con coma (en España se escribe con coma)", () => {
    expect(validarPlato(bueno)).toBeNull();
    expect(validarPlato({ ...bueno, precio: "2,5" })).toBeNull();
  });

  it("rechaza precio 0, negativo, vacío o que no es número", () => {
    for (const precio of [0, -2, "", "gratis"]) {
      expect(validarPlato({ ...bueno, precio })).toMatch(/precio/);
    }
  });

  it("rechaza nombre de espacios y categoría en minúsculas", () => {
    expect(validarPlato({ ...bueno, nombre: "   " })).toMatch(/nombre/);
    expect(validarPlato({ ...bueno, categoria: "gildas" })).toMatch(/categoría/);
  });
});

describe("croquetas por unidad", () => {
  it("no deja pedir menos de la tapa de 3", () => {
    expect(precioCroquetas(2, 2)).toBeNull();
    expect(precioCroquetas(2, 3)).toBe(6);
  });

  it("a partir de 3 se puede pedir cualquier número, como 4, y redondea a céntimos", () => {
    expect(precioCroquetas(2, 4)).toBe(8);
    expect(nombreFormato(4)).toBe("4 croquetas");
    expect(precioCroquetas(2.2, 3)).toBe(6.6); // 2.2 * 3 da 6.6000000000000005 en JS
  });

  it("5 y 8 son la media ración y la ración", () => {
    expect(nombreFormato(5)).toBe("Media ración");
    expect(nombreFormato(8)).toBe("Ración");
  });
});

describe("agruparPorCategoria", () => {
  it("respeta el orden de la carta y no saca secciones vacías", () => {
    const platos = [
      { nombre: "Tabla de quesos", categoria: "Platos" },
      { nombre: "Jamón", categoria: "Croquetas" },
    ];
    expect(agruparPorCategoria(platos).map((g) => g.categoria)).toEqual(["Croquetas", "Platos"]);
    expect(agruparPorCategoria([])).toEqual([]);
  });
});
