import { getBar } from "@/lib/db";
import {
  agruparPorCategoria,
  disponiblesPrimero,
  esPorUnidad,
  euros,
  idSeccion,
  preciosFormatos,
  MINIMO_CROQUETAS,
  FORMATOS_CROQUETAS,
} from "@/lib/carta";
import CalculadoraCroquetas from "@/components/CalculadoraCroquetas";

// La carta que ve el cliente al escanear el QR. Se genera en el servidor;
// solo la calculadora de croquetas necesita JavaScript en el móvil
export default async function Carta({ params }) {
  const { slug } = await params;
  const bar = await getBar(slug); // el layout ya ha comprobado que existe

  const grupos = agruparPorCategoria(bar.platos);

  if (grupos.length === 0) {
    return <p className="text-center text-suave">La carta está vacía de momento.</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <p className="text-center text-sm bg-tinta text-crema rounded-lg py-2 px-4 dark:bg-tarjeta dark:text-tinta dark:border dark:border-linea">
        Para pedir, acércate a la barra
      </p>

      {grupos.map((grupo) => (
        <section key={grupo.categoria} id={idSeccion(grupo.categoria)}>
          <h2 className="font-titulo text-2xl uppercase tracking-wider text-center mb-1">{grupo.categoria}</h2>

          {grupo.categoria === "Croquetas" ? (
            <SeccionCroquetas croquetas={disponiblesPrimero(grupo.platos)} />
          ) : (
            <ul className="bg-tarjeta rounded-xl shadow-sm divide-y divide-linea mt-3">
              {disponiblesPrimero(grupo.platos).map((plato) => (
                <Fila key={plato.id} plato={plato} />
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

// Una línea de la carta: nombre ...... precio
function Fila({ plato }) {
  return (
    <li className={`flex items-baseline gap-2 px-4 py-3 ${plato.agotado ? "text-apagado" : ""}`}>
      <span className={plato.agotado ? "line-through" : ""}>{plato.nombre}</span>
      <span className="flex-1 border-b border-dotted border-linea" />
      {plato.agotado ? (
        <span className="text-cereza text-sm">Agotado hoy</span>
      ) : (
        <span className="font-semibold whitespace-nowrap">
          {euros(plato.precio)}
          {esPorUnidad(plato) && " / ud."}
        </span>
      )}
    </li>
  );
}

// Croquetas: una tabla con la tapa, la media y la ración de cada sabor ya calculadas
function SeccionCroquetas({ croquetas }) {
  const disponibles = croquetas.filter((c) => !c.agotado);

  return (
    <>
      <p className="text-center text-sm text-suave mb-3">
        Mínimo {MINIMO_CROQUETAS}. Si quieres 4, 6 o 7, también se piden sueltas.
      </p>
      <div className="bg-tarjeta rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-tinta text-crema font-titulo dark:bg-black dark:text-tinta">
            <tr>
              <th className="text-left font-normal px-3 py-2">Sabor</th>
              {FORMATOS_CROQUETAS.map((f) => (
                <th key={f.nombre} className="font-normal px-1 py-2 leading-tight">
                  {f.nombre}
                  <span className="block text-xs opacity-70">{f.unidades} uds.</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-linea">
            {croquetas.map((c) => (
              <tr key={c.id} className={c.agotado ? "text-apagado" : ""}>
                <td className="px-3 py-3">
                  <span className={`font-semibold ${c.agotado ? "line-through" : ""}`}>{c.nombre}</span>
                  <span className="block text-xs text-suave">
                    {c.agotado ? <span className="text-cereza">Agotada hoy</span> : `${euros(c.precio)} / ud.`}
                  </span>
                </td>
                {preciosFormatos(c.precio).map((f) => (
                  <td key={f.nombre} className="text-center font-semibold px-1 whitespace-nowrap">
                    {c.agotado ? "–" : euros(f.precio)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {disponibles.length > 0 && <CalculadoraCroquetas croquetas={disponibles} />}
    </>
  );
}
