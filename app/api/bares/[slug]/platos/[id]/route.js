import { getBar, claveCorrecta, editarPlato, borrarPlato } from "@/lib/db";
import { esquemaCambios, validar } from "@/lib/esquemas";

// Comprobaciones comunes a PATCH y DELETE. Devuelve una respuesta de error o null
async function comprobar(request, slug) {
  const bar = await getBar(slug);
  if (!bar) return Response.json({ error: "Ese bar no existe" }, { status: 404 });

  if (!(await claveCorrecta(slug, request.headers.get("x-clave")))) {
    return Response.json({ error: "Clave incorrecta" }, { status: 401 });
  }
  return null;
}

// PATCH /api/bares/la-bolita-negra/platos/5 → marcar agotado o cambiar precio
export async function PATCH(request, { params }) {
  const { slug, id } = await params;
  const fallo = await comprobar(request, slug);
  if (fallo) return fallo;

  let datos;
  try {
    datos = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON" }, { status: 400 });
  }

  // Zod: agotado tiene que ser true/false, el precio mayor que 0, y algo tiene que cambiar
  const { datos: cambios, error } = validar(esquemaCambios, datos);
  if (error) return Response.json({ error }, { status: 400 });

  const plato = await editarPlato(slug, Number(id), cambios);
  if (!plato) return Response.json({ error: "Ese plato no existe" }, { status: 404 });
  return Response.json(plato);
}

// DELETE /api/bares/la-bolita-negra/platos/5 → quitar un plato de la carta
export async function DELETE(request, { params }) {
  const { slug, id } = await params;
  const fallo = await comprobar(request, slug);
  if (fallo) return fallo;

  const borrado = await borrarPlato(slug, Number(id));
  if (!borrado) return Response.json({ error: "Ese plato no existe" }, { status: 404 });
  return new Response(null, { status: 204 });
}
