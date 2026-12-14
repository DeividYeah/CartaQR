import Link from "next/link";
import { getBares } from "@/lib/db";

// Server Component: lee los bares en el servidor, sin useEffect
export default async function Inicio() {
  const bares = await getBares();

  return (
    <>
      <header className="bg-tinta text-crema">
        <div className="max-w-4xl mx-auto px-4 py-3 font-bold">▣ Carta QR</div>
      </header>
    <main className="max-w-4xl mx-auto px-4 py-8">
    <section>
      <h1 className="text-3xl font-bold mb-2">La carta de tu bar en un QR</h1>
      <p className="text-suave mb-8 max-w-2xl">
        El cliente escanea el QR de la mesa y ve la carta en el móvil. Si se acaba un plato o cambia un precio, el
        bar lo cambia desde su panel y la carta se actualiza al momento, sin volver a imprimir nada.
      </p>

      <h2 className="text-xl font-semibold mb-3">Bares</h2>
      <ul className="grid gap-4 sm:grid-cols-2">
        {bares.map((bar) => (
          <li key={bar.slug}>
            <Link
              href={`/bar/${bar.slug}`}
              className="flex items-center gap-4 bg-tarjeta rounded-xl p-4 shadow-sm border border-transparent hover:border-tinta"
            >
              {bar.logo && <img src={bar.logo} alt="" className="h-14 w-auto dark:invert" />}
              <div>
                <p className="font-semibold">{bar.nombre}</p>
                <p className="text-sm text-suave">{bar.platos.length} platos en la carta</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
    </main>
    </>
  );
}
