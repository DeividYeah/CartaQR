// Funciones puras (sin React ni Next ni ficheros): se prueban con Vitest.

// Orden en el que salen las secciones en la carta (las vacías no se ven).
// Primero los vermuts, que es lo que es el bar; luego comer y luego el resto de bebidas
export const CATEGORIAS = [
  "Vermuts",
  "Croquetas",
  "Gildas",
  "Tapas",
  "Vinos",
  "Espumosos",
  "Cócteles de aperitivo",
  "Cócteles clásicos",
  "Bebidas",
];

// Nombre corto para el menú de secciones, para que quepan más en el móvil
const CORTOS = { "Cócteles de aperitivo": "Aperitivo", "Cócteles clásicos": "Cócteles" };
export function nombreCorto(categoria) {
  return CORTOS[categoria] ?? categoria;
}

// En las croquetas el precio del plato es el de UNA croqueta suelta.
// La tapa, la media y la ración tienen su propio precio (más barato que sueltas): vienen del bar
export function esPorUnidad(plato) {
  return plato.categoria === "Croquetas";
}

// Precio de un pedido de croquetas: el formato más grande que quepa + las que sobren sueltas.
// Ej.: 4 = tapa de 3 + 1 suelta; 6 = media de 5 + 1 suelta. null si son menos que la tapa
export function precioCroquetas(unidades, formatos, precioSuelta) {
  const ordenados = [...formatos].sort((a, b) => b.unidades - a.unidades);
  const minimo = ordenados[ordenados.length - 1].unidades;
  if (!Number.isInteger(unidades) || unidades < minimo) return null;

  const base = ordenados.find((f) => f.unidades <= unidades);
  const sueltas = unidades - base.unidades;
  return Math.round((base.precio + sueltas * precioSuelta) * 100) / 100;
}

// Cómo se llama el pedido: "Tapa", "Ración"... o "4 croquetas" si no es un formato
export function nombreFormato(unidades, formatos) {
  const formato = formatos.find((f) => f.unidades === unidades);
  return formato ? formato.nombre : `${unidades} croquetas`;
}

// Los agotados van al final de su sección para que no estorben
export function disponiblesPrimero(platos) {
  return [...platos.filter((p) => !p.agotado), ...platos.filter((p) => p.agotado)];
}

// Id para enlazar a una sección: "Croquetas" → "croquetas"
export function idSeccion(categoria) {
  return categoria.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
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
