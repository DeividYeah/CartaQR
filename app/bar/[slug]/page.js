import { getBar } from "@/lib/db";
import { agruparPorCategoria, disponiblesPrimero, esPorUnidad, euros, idSeccion } from "@/lib/carta";
import CalculadoraCroquetas from "@/components/CalculadoraCroquetas";
import { idiomaActual } from "@/lib/idioma-servidor";
import { t, traducir } from "@/lib/idiomas";

// La carta que ve el cliente al escanear el QR. Se genera en el servidor;
// solo la calculadora de croquetas necesita JavaScript en el móvil
export default async function Carta({ params }) {
  const { slug } = await params;
  const bar = await getBar(slug); // el layout ya ha comprobado que existe

  const idioma = await idiomaActual();
  const grupos = agruparPorCategoria(bar.platos);

  if (grupos.length === 0) {
    return <p className="text-center text-suave">La carta está vacía de momento.</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <p className="text-center text-sm bg-tinta text-crema rounded-lg py-2 px-4 dark:bg-tarjeta dark:text-tinta dark:border dark:border-linea">
        {t(idioma, "avisoBarra")}
      </p>

      {grupos.map((grupo) => (
        <section key={grupo.categoria} id={idSeccion(grupo.categoria)}>
          <h2 className="font-titulo text-2xl uppercase tracking-wider text-center mb-3">
            {traducir(idioma, grupo.categoria)}
            {/* Las gildas se cobran por unidad: se avisa en el título */}
            {grupo.categoria === "Gildas" && <span className="normal-case"> {t(idioma, "unidad")}</span>}
          </h2>

          {grupo.categoria === "Croquetas" && bar.croquetas ? (
            <SeccionCroquetas croquetas={disponiblesPrimero(grupo.platos)} formatos={bar.croquetas} idioma={idioma} />
          ) : (
            <ul className="bg-tarjeta rounded-xl shadow-sm divide-y divide-linea">
              {disponiblesPrimero(grupo.platos).map((plato) => (
                <Fila key={plato.id} plato={plato} idioma={idioma} />
              ))}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}

// Una línea de la carta: nombre ...... precio, y debajo la descripción si la tiene
function Fila({ plato, idioma }) {
  return (
    <li className={`px-4 py-3 ${plato.agotado ? "text-apagado" : ""}`}>
      <div className="flex items-baseline gap-2">
        <span className={`font-medium ${plato.agotado ? "line-through" : ""}`}>{traducir(idioma, plato.nombre)}</span>
        <span className="flex-1 border-b border-dotted border-linea" />
        {plato.agotado ? (
          <span className="text-cereza text-sm">{t(idioma, "agotadoHoy")}</span>
        ) : (
          <span className="font-semibold whitespace-nowrap">
            {euros(plato.precio)}
            {esPorUnidad(plato) && t(idioma, "porUd")}
          </span>
        )}
      </div>
      {plato.descripcion && <p className="text-sm text-suave mt-1 pr-12">{traducir(idioma, plato.descripcion)}</p>}
    </li>
  );
}

// Croquetas: todos los sabores cuestan lo mismo, así que primero los precios y luego los sabores
function SeccionCroquetas({ croquetas, formatos, idioma }) {
  const disponibles = croquetas.filter((c) => !c.agotado);
  const precioSuelta = disponibles[0]?.precio;

  return (
    <div className="bg-tarjeta rounded-xl shadow-sm p-4">
      <p className="text-center text-sm text-suave mb-3">{t(idioma, "notaCroquetas")}</p>

      <div className="grid grid-cols-3 gap-2 text-center mb-4">
        {formatos.map((f) => (
          <div key={f.nombre} className="rounded-lg bg-crema py-3">
            <div className="font-titulo leading-tight">{traducir(idioma, f.nombre)}</div>
            <div className="text-xs text-suave">{f.unidades} {t(idioma, "uds")}</div>
            <div className="font-semibold text-lg mt-1">{euros(f.precio)}</div>
          </div>
        ))}
      </div>

      <ul className="flex flex-wrap justify-center gap-2 mb-1">
        {croquetas.map((c) => (
          <li
            key={c.id}
            className={`rounded-full border border-linea px-3 py-1 text-sm ${c.agotado ? "text-apagado line-through" : ""}`}
          >
            {traducir(idioma, c.nombre)}
            {c.agotado && <span className="no-underline text-cereza"> · {t(idioma, "agotada")}</span>}
          </li>
        ))}
      </ul>

      {disponibles.length > 0 && precioSuelta && (
        <CalculadoraCroquetas croquetas={disponibles} formatos={formatos} precioSuelta={precioSuelta} idioma={idioma} />
      )}
    </div>
  );
}
