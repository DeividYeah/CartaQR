import Link from "next/link";
import { notFound } from "next/navigation";
import { getBar } from "@/lib/db";

// Layout anidado: el logo y el menú del bar se quedan fijos en carta, QR y panel
export default async function BarLayout({ children, params }) {
  const { slug } = await params;
  const bar = await getBar(slug);

  // Si el bar no existe, se ve app/not-found.js
  if (!bar) notFound();

  return (
    <div>
      <div className="text-center mb-6">
        {bar.logo ? (
          <img src={bar.logo} alt={`Logo de ${bar.nombre}`} className="mx-auto h-28 w-auto" />
        ) : (
          <h1 className="text-3xl font-bold">{bar.nombre}</h1>
        )}
        <p className="text-gray-600 mt-2">{bar.lema}</p>
      </div>

      <nav className="flex justify-center gap-2 mb-8 text-sm">
        <Link href={`/bar/${slug}`} className="px-4 py-2 rounded-full bg-white shadow-sm hover:bg-tinta hover:text-crema">
          Carta
        </Link>
        <Link href={`/bar/${slug}/qr`} className="px-4 py-2 rounded-full bg-white shadow-sm hover:bg-tinta hover:text-crema">
          QR
        </Link>
        <Link href={`/bar/${slug}/panel`} className="px-4 py-2 rounded-full bg-white shadow-sm hover:bg-tinta hover:text-crema">
          Panel del bar
        </Link>
      </nav>

      {children}
    </div>
  );
}
