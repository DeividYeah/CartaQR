import { getBar, claveCorrecta, crearPlato } from "@/lib/db";
import { validarPlato, aNumero } from "@/lib/carta";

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

  const error = validarPlato(datos);
  if (error) return Response.json({ error }, { status: 400 });

  // Solo guardamos los campos que esperamos, no lo que nos manden
  const plato = await crearPlato(slug, {
    nombre: datos.nombre.trim(),
    categoria: datos.categoria,
    precio: aNumero(datos.precio),
  });
  return Response.json(plato, { status: 201 });
}
