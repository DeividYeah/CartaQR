import { getBar, claveCorrecta, crearPlato } from "@/lib/db";
import { esquemaPlato, validar } from "@/lib/esquemas";

// GET /api/bares/la-bolita-negra/platos → la carta del bar (pública)
export async function GET(request, { params }) {
  const { slug } = await params;
  const bar = await getBar(slug);

  if (!bar) return Response.json({ error: "Ese bar no existe" }, { status: 404 });
  return Response.json(bar.platos);
}

// POST /api/bares/la-bolita-negra/platos → añade un plato (solo el dueño, con su clave)
export async function POST(request, { params }) {
  const { slug } = await params;
  const bar = await getBar(slug);
  if (!bar) return Response.json({ error: "Ese bar no existe" }, { status: 404 });

  if (!(await claveCorrecta(slug, request.headers.get("x-clave")))) {
    return Response.json({ error: "Clave incorrecta" }, { status: 401 });
  }

  let datos;
  try {
    datos = await request.json();
  } catch {
    return Response.json({ error: "El cuerpo debe ser JSON" }, { status: 400 });
  }

  // Zod comprueba los datos y devuelve solo los campos del esquema, ya limpios
  const { datos: plato, error } = validar(esquemaPlato, datos);
  if (error) return Response.json({ error }, { status: 400 });

  const creado = await crearPlato(slug, plato);
  return Response.json(creado, { status: 201 });
}
