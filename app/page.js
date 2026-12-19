import Link from "next/link";
import { getBares } from "@/lib/db";
import BotonTema from "@/components/BotonTema";
import SelectorIdioma from "@/components/SelectorIdioma";
import { idiomaActual } from "@/lib/idioma-servidor";
import { t, traducir } from "@/lib/idiomas";

// Portada: bienvenida al bar y botón a la carta. Server Component, lee el bar en el servidor
export default async function Inicio() {
  const [bar] = await getBares();
  const idioma = await idiomaActual();

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-12">
      <div className="absolute top-3 left-3">
        <SelectorIdioma idioma={idioma} />
      </div>
      <div className="absolute top-3 right-3">
        <BotonTema idioma={idioma} />
      </div>

      {bar.logo && <img src={bar.logo} alt={bar.nombre} className="h-28 sm:h-36 w-auto dark:invert mb-4" />}
      <p className="font-titulo text-lg text-suave mb-8">{traducir(idioma, bar.lema)}</p>

      <h1 className="font-titulo text-3xl mb-3">{t(idioma, "bienvenida")}</h1>
      <p className="text-suave max-w-sm mb-8">
        {t(idioma, "textoPortada", { bar: bar.nombre })}
      </p>

      <Link href={`/bar/${bar.slug}`} className="font-titulo text-lg rounded-full bg-tinta text-crema px-8 h-12 inline-flex items-center shadow-sm">
        {t(idioma, "verCarta")}
      </Link>

      {bar.direccion && <p className="text-sm text-suave mt-10">{bar.direccion}</p>}
    </main>
  );
}
