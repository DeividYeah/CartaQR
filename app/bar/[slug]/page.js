import { getBar } from "@/lib/db";
import { agruparPorCategoria, euros } from "@/lib/carta";

// La carta que ve el cliente al escanear el QR. Todo en el servidor: no hace falta JavaScript en el móvil
export default async function Carta({ params }) {
  const { slug } = await params;
  const bar = await getBar(slug); // el layout ya ha comprobado que existe

  const grupos = agruparPorCategoria(bar.platos);

  if (grupos.length === 0) {
    return <p className="text-center text-gray-500">La carta está vacía de momento.</p>;
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded-xl shadow-sm p-6">
      {grupos.map((grupo) => (
        <section key={grupo.categoria} className="mb-6 last:mb-0">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b-2 border-tinta mb-3">
            {grupo.categoria}
          </h2>
          <ul className="flex flex-col gap-2">
            {grupo.platos.map((plato) => (
              <li key={plato.id} className={`flex justify-between gap-4 ${plato.agotado ? "text-gray-400" : ""}`}>
                <span className={plato.agotado ? "line-through" : ""}>{plato.nombre}</span>
                <span className="whitespace-nowrap">
                  {plato.agotado ? <span className="text-cereza text-sm">Agotado</span> : euros(plato.precio)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
