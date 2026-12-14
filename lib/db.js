// "Base de datos" de la app: un fichero JSON con los bares y sus cartas.
// Para un bar de verdad bastaría; con muchos bares habría que pasar a una base de datos.
import { readFile, writeFile } from "fs/promises";
import path from "path";

const FICHERO = path.join(process.cwd(), "data", "bares.json");

async function leerBares() {
  const texto = await readFile(FICHERO, "utf-8");
  return JSON.parse(texto);
}

async function guardarBares(bares) {
  await writeFile(FICHERO, JSON.stringify(bares, null, 2));
}

// Lista de bares SIN la clave (la clave nunca sale del servidor)
export async function getBares() {
  const bares = await leerBares();
  return bares.map(({ clave, ...bar }) => bar);
}

// Un bar sin la clave, o null si no existe
export async function getBar(slug) {
  const bares = await getBares();
  return bares.find((b) => b.slug === slug) ?? null;
}

// Comprueba la clave del dueño del bar
export async function claveCorrecta(slug, clave) {
  const bares = await leerBares();
  const bar = bares.find((b) => b.slug === slug);
  return bar !== undefined && bar.clave === clave;
}

// Añade un plato y lo devuelve con su id nuevo
export async function crearPlato(slug, datos) {
  const bares = await leerBares();
  const bar = bares.find((b) => b.slug === slug);
  const id = Math.max(0, ...bar.platos.map((p) => p.id)) + 1;
  const plato = { id, ...datos, agotado: false };
  bar.platos.push(plato);
  await guardarBares(bares);
  return plato;
}

// Cambia campos de un plato (precio, agotado...). Devuelve el plato o null si no existe
export async function editarPlato(slug, id, cambios) {
  const bares = await leerBares();
  const bar = bares.find((b) => b.slug === slug);
  const plato = bar.platos.find((p) => p.id === id);
  if (!plato) return null;
  Object.assign(plato, cambios);
  await guardarBares(bares);
  return plato;
}

// Borra un plato. Devuelve true si existía
export async function borrarPlato(slug, id) {
  const bares = await leerBares();
  const bar = bares.find((b) => b.slug === slug);
  const antes = bar.platos.length;
  bar.platos = bar.platos.filter((p) => p.id !== id);
  await guardarBares(bares);
  return bar.platos.length < antes;
}
