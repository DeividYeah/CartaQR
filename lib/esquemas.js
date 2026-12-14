// Validación con Zod de lo que llega a la API desde el panel del bar.
// Solo lo usa el servidor (los Route Handlers), así que Zod no se descarga en el móvil del cliente.
import { z } from "zod";
import { CATEGORIAS, aNumero } from "./carta";

// El precio puede llegar como número o como texto con coma ("2,5")
const precio = z.preprocess(
  aNumero,
  z
    .number({ error: "El precio tiene que ser un número" })
    .positive("El precio tiene que ser mayor que 0")
    .max(999, "El precio es demasiado alto"),
);

// Plato nuevo (POST)
export const esquemaPlato = z.object({
  nombre: z.string({ error: "Falta el nombre" }).trim().min(2, "El nombre debe tener al menos 2 letras"),
  categoria: z.enum(CATEGORIAS, { error: "La categoría no existe" }),
  precio,
});

// Cambios en un plato (PATCH): agotado y/o precio, pero algo tiene que cambiar
export const esquemaCambios = z
  .object({
    agotado: z.boolean({ error: "Agotado tiene que ser true o false" }).optional(),
    precio: precio.optional(),
  })
  .refine((c) => c.agotado !== undefined || c.precio !== undefined, "No hay nada que cambiar");

// Valida con un esquema. Devuelve { datos } si está bien o { error } con el primer motivo
export function validar(esquema, entrada) {
  const resultado = esquema.safeParse(entrada);
  if (resultado.success) return { datos: resultado.data };
  return { error: resultado.error.issues[0].message };
}
