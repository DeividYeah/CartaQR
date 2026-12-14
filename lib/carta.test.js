import { describe, it, expect } from "vitest";
import { agruparPorCategoria, precioCroquetas, nombreFormato, preciosFormatos, disponiblesPrimero } from "./carta";
import { esquemaPlato, esquemaCambios, validar } from "./esquemas";

// Atajo: devuelve el texto de error, o null si los datos son válidos
const validarPlato = (datos) => validar(esquemaPlato, datos).error ?? null;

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

describe("esquemaCambios (PATCH)", () => {
  it("deja cambiar solo el precio sin tocar agotado, y rechaza un cambio vacío", () => {
    expect(validar(esquemaCambios, { precio: "3,6" }).datos).toEqual({ precio: 3.6 });
    expect(validar(esquemaCambios, {}).error).toMatch(/nada que cambiar/);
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

describe("cosas para que la carta sea cómoda", () => {
  it("la tapa, la media y la ración salen ya calculadas", () => {
    expect(preciosFormatos(2.2).map((f) => f.precio)).toEqual([6.6, 11, 17.6]);
  });

  it("los agotados bajan al final sin cambiar el orden de los demás", () => {
    const platos = [
      { nombre: "A", agotado: true },
      { nombre: "B", agotado: false },
      { nombre: "C", agotado: false },
    ];
    expect(disponiblesPrimero(platos).map((p) => p.nombre)).toEqual(["B", "C", "A"]);
  });
});
