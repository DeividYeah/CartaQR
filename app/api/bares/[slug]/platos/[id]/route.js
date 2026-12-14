import { getBar, claveCorrecta, editarPlato, borrarPlato } from "@/lib/db";
import { aNumero } from "@/lib/carta";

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

  const cambios = {};
  if (typeof datos.agotado === "boolean") cambios.agotado = datos.agotado;
  if (datos.precio !== undefined) {
    const precio = aNumero(datos.precio);
    if (!Number.isFinite(precio) || precio <= 0) {
      return Response.json({ error: "El precio tiene que ser mayor que 0" }, { status: 400 });
    }
    cambios.precio = precio;
  }
  if (Object.keys(cambios).length === 0) {
    return Response.json({ error: "No hay nada que cambiar" }, { status: 400 });
  }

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
