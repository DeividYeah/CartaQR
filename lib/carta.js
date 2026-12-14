// Funciones puras (sin React ni Next ni ficheros): se prueban con Vitest.

export const CATEGORIAS = ["Tapas", "Raciones", "Postres", "Bebidas"];

// Convierte un precio a número aceptando coma o punto: "2,5" y "2.5" valen 2.5
export function aNumero(valor) {
  if (valor === "" || valor === null || valor === undefined) return NaN;
  return Number(String(valor).replace(",", "."));
}

// Comprueba los datos de un plato nuevo. Devuelve un texto de error o null si está bien.
export function validarPlato(datos) {
  const nombre = (datos.nombre ?? "").trim();
  const precio = aNumero(datos.precio);

  if (nombre.length < 2) return "El nombre debe tener al menos 2 letras";
  if (!CATEGORIAS.includes(datos.categoria)) return "La categoría no existe";
  if (!Number.isFinite(precio) || precio <= 0) {
    return "El precio tiene que ser un número mayor que 0";
  }
  if (precio > 999) return "El precio es demasiado alto";
  return null;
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
