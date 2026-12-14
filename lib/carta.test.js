import { describe, it, expect } from "vitest";
import { agruparPorCategoria, precioCroquetas, nombreFormato, disponiblesPrimero } from "./carta";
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

describe("croquetas: formatos con precio propio y sueltas", () => {
  // Precios de La Bolita Negra; la suelta a 1,10 €
  const formatos = [
    { nombre: "Tapa", unidades: 3, precio: 3.3 },
    { nombre: "Media ración", unidades: 5, precio: 5.4 },
    { nombre: "Ración", unidades: 8, precio: 8.5 },
  ];

  it("no deja pedir menos de la tapa de 3", () => {
    expect(precioCroquetas(2, formatos, 1.1)).toBeNull();
  });

  it("tapa, media y ración cuestan lo que dice la carta, no unidades × precio", () => {
    expect(precioCroquetas(3, formatos, 1.1)).toBe(3.3);
    expect(precioCroquetas(5, formatos, 1.1)).toBe(5.4);
    expect(precioCroquetas(8, formatos, 1.1)).toBe(8.5);
  });

  it("4 es la tapa más 1 suelta, 7 es la media más 2 y 9 es la ración más 1", () => {
    expect(precioCroquetas(4, formatos, 1.1)).toBe(4.4);
    expect(precioCroquetas(7, formatos, 1.1)).toBe(7.6);
    expect(precioCroquetas(9, formatos, 1.1)).toBe(9.6);
    expect(nombreFormato(4, formatos)).toBe("4 croquetas");
    expect(nombreFormato(5, formatos)).toBe("Media ración");
  });
});

describe("agruparPorCategoria", () => {
  it("respeta el orden de la carta y no saca secciones vacías", () => {
    const platos = [
      { nombre: "Ensaladilla rusa", categoria: "Tapas" },
      { nombre: "Jamón", categoria: "Croquetas" },
    ];
    expect(agruparPorCategoria(platos).map((g) => g.categoria)).toEqual(["Croquetas", "Tapas"]);
    expect(agruparPorCategoria([])).toEqual([]);
  });
});

describe("cosas para que la carta sea cómoda", () => {
  it("los agotados bajan al final sin cambiar el orden de los demás", () => {
    const platos = [
      { nombre: "A", agotado: true },
      { nombre: "B", agotado: false },
      { nombre: "C", agotado: false },
    ];
    expect(disponiblesPrimero(platos).map((p) => p.nombre)).toEqual(["B", "C", "A"]);
  });
});
