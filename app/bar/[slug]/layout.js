import Link from "next/link";
import { notFound } from "next/navigation";
import { getBar } from "@/lib/db";
import { agruparPorCategoria, idSeccion, nombreCorto } from "@/lib/carta";
import MenuSecciones from "@/components/MenuSecciones";
import BotonTema from "@/components/BotonTema";
import BotonQR from "@/components/BotonQR";
import SelectorIdioma from "@/components/SelectorIdioma";
import { qrDeLaCarta } from "@/lib/qr";
import { idiomaActual } from "@/lib/idioma-servidor";
import { traducir } from "@/lib/idiomas";

// Layout anidado: logo, menú de secciones y pie del bar, iguales en carta, QR y panel
export default async function BarLayout({ children, params }) {
  const { slug } = await params;
  const bar = await getBar(slug);

  // Si el bar no existe, se ve app/not-found.js
  if (!bar) notFound();

  const { svg } = await qrDeLaCarta(slug);
  const idioma = await idiomaActual();
  const secciones = agruparPorCategoria(bar.platos).map((g) => ({ id: idSeccion(g.categoria), nombre: traducir(idioma, nombreCorto(g.categoria)) }));

  return (
    <div className="min-h-screen flex flex-col">
      <header className="relative text-center pt-6 pb-3 px-4">
        <div className="absolute top-3 left-3">
          <SelectorIdioma idioma={idioma} />
        </div>
        <div className="absolute top-3 right-3 flex gap-2">
          <BotonQR svg={svg} idioma={idioma} />
          <BotonTema idioma={idioma} />
        </div>
        <Link href={`/bar/${slug}`}>
          {bar.logo ? (
            <img src={bar.logo} alt={bar.nombre} className="mx-auto h-20 sm:h-28 w-auto dark:invert" />
          ) : (
            <h1 className="font-titulo text-4xl">{bar.nombre}</h1>
          )}
        </Link>
        <p className="font-titulo text-base mt-1 text-suave">{traducir(idioma, bar.lema)}</p>
      </header>

      {/* Menú pegajoso: el cliente salta a la sección que quiere sin hacer scroll */}
      <MenuSecciones slug={slug} secciones={secciones} />

      <main className="flex-1 w-full max-w-xl mx-auto px-4 py-6">{children}</main>

      <footer className="text-center text-sm text-suave py-8 px-4 flex flex-col gap-1">
        {bar.direccion && <p>{bar.direccion}</p>}
        {bar.instagram && (
          <p>
            <a href={`https://www.instagram.com/${bar.instagram}/`} className="underline">
              @{bar.instagram}
            </a>
          </p>
        )}
      </footer>
    </div>
  );
}
