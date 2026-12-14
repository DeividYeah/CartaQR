// Funciones puras (sin React ni Next ni ficheros): se prueban con Vitest.

// Orden en el que salen las secciones en la carta (las vacías no se ven)
export const CATEGORIAS = ["Croquetas", "Gildas", "Platos", "Vermuts", "Vinos", "Refrescos"];

// Las croquetas se cobran por unidad: mínimo la tapa de 3 y, a partir de ahí, las que quieras
export const MINIMO_CROQUETAS = 3;
export const FORMATOS_CROQUETAS = [
  { nombre: "Tapa", unidades: 3 },
  { nombre: "Media ración", unidades: 5 },
  { nombre: "Ración", unidades: 8 },
];

// ¿Este plato tiene precio por unidad?
export function esPorUnidad(plato) {
  return plato.categoria === "Croquetas";
}

// Precio de un pedido de croquetas, o null si no se puede pedir esa cantidad
export function precioCroquetas(precioUnidad, unidades) {
  if (!Number.isInteger(unidades) || unidades < MINIMO_CROQUETAS) return null;
  return Math.round(precioUnidad * unidades * 100) / 100;
}

// Precio de la tapa, la media y la ración de una croqueta, para no tener que hacer cuentas
export function preciosFormatos(precioUnidad) {
  return FORMATOS_CROQUETAS.map((f) => ({ ...f, precio: precioCroquetas(precioUnidad, f.unidades) }));
}

// Los agotados van al final de su sección para que no estorben
export function disponiblesPrimero(platos) {
  return [...platos.filter((p) => !p.agotado), ...platos.filter((p) => p.agotado)];
}

// Id para enlazar a una sección: "Croquetas" → "croquetas"
export function idSeccion(categoria) {
  return categoria.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
}

// Cómo se llama el pedido: "Tapa", "Ración"... o "4 croquetas" si no es un formato
export function nombreFormato(unidades) {
  const formato = FORMATOS_CROQUETAS.find((f) => f.unidades === unidades);
  return formato ? formato.nombre : `${unidades} croquetas`;
}

// Convierte un precio a número aceptando coma o punto: "2,5" y "2.5" valen 2.5
export function aNumero(valor) {
  if (valor === "" || valor === null || valor === undefined) return NaN;
  return Number(String(valor).replace(",", "."));
}

// Agrupa los platos por categoría, en el orden de la carta.
// Las categorías sin platos no aparecen.
export function agruparPorCategoria(platos) {
  return CATEGORIAS.map((categoria) => ({
    categoria,
    platos: platos.filter((p) => p.categoria === categoria),
  })).filter((grupo) => grupo.platos.length > 0);
}

// Formatea un precio en euros al estilo español: 5,50 €
export function euros(cantidad) {
  return cantidad.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}
