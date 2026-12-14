import { getBar } from "@/lib/db";
import { agruparPorCategoria, esPorUnidad, euros, FORMATOS_CROQUETAS } from "@/lib/carta";
import CalculadoraCroquetas from "@/components/CalculadoraCroquetas";

// La carta que ve el cliente al escanear el QR. Se genera en el servidor;
// solo la calculadora de croquetas necesita JavaScript en el móvil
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
        <section key={grupo.categoria} className="mb-8 last:mb-0">
          <h2 className="text-lg font-bold uppercase tracking-widest border-b-2 border-tinta mb-3">
            {grupo.categoria}
          </h2>

          {grupo.categoria === "Croquetas" && (
            <p className="text-sm text-gray-600 mb-3">
              {FORMATOS_CROQUETAS.map((f) => `${f.nombre} ${f.unidades}`).join(" · ")}. Mínimo la tapa de 3; a partir
              de ahí, las unidades que quieras.
            </p>
          )}

          <ul className="flex flex-col gap-2">
            {grupo.platos.map((plato) => (
              <li key={plato.id} className={`flex justify-between gap-4 ${plato.agotado ? "text-gray-400" : ""}`}>
                <span className={plato.agotado ? "line-through" : ""}>{plato.nombre}</span>
                <span className="whitespace-nowrap">
                  {plato.agotado ? (
                    <span className="text-cereza text-sm">Agotado</span>
                  ) : (
                    euros(plato.precio) + (esPorUnidad(plato) ? " / ud." : "")
                  )}
                </span>
              </li>
            ))}
          </ul>

          {grupo.categoria === "Croquetas" && (
            <CalculadoraCroquetas croquetas={grupo.platos.filter((p) => !p.agotado)} />
          )}
        </section>
      ))}
    </div>
  );
}
