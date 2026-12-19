import Link from "next/link";
import { getBares } from "@/lib/db";
import BotonTema from "@/components/BotonTema";

// Portada: bienvenida al bar y botón a la carta. Server Component, lee el bar en el servidor
export default async function Inicio() {
  const [bar] = await getBares();

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-12">
      <div className="absolute top-3 right-3">
        <BotonTema />
      </div>

      {bar.logo && <img src={bar.logo} alt={bar.nombre} className="h-28 sm:h-36 w-auto dark:invert mb-4" />}
      <p className="font-titulo text-lg text-suave mb-8">{bar.lema}</p>

      <h1 className="font-titulo text-3xl mb-3">¡Bienvenido!</h1>
      <p className="text-suave max-w-sm mb-8">
        Gracias por venir a {bar.nombre}. Vermut de grifo y de bodega, croquetas caseras, gildas y tapas en plena Cava
        Baja. Echa un vistazo a la carta y, cuando lo tengas claro, acércate a la barra.
      </p>

      <Link href={`/bar/${bar.slug}`} className="font-titulo text-lg rounded-full bg-tinta text-crema px-8 h-12 inline-flex items-center shadow-sm">
        Ver la carta
      </Link>

      {bar.direccion && <p className="text-sm text-suave mt-10">{bar.direccion}</p>}
    </main>
  );
}
