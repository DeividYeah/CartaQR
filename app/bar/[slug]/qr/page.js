import { getBar } from "@/lib/db";
import { qrDeLaCarta } from "@/lib/qr";

// Página para imprimir el QR de las mesas (se genera en el servidor)
export default async function PaginaQR({ params }) {
  const { slug } = await params;
  const bar = await getBar(slug);
  const { url, svg } = await qrDeLaCarta(slug);

  return (
    <div className="max-w-sm mx-auto bg-white text-black rounded-xl shadow-sm p-6 text-center">
      <p className="font-bold text-xl mb-1">{bar.nombre}</p>
      <p className="text-gray-600 mb-4">Escanea para ver la carta</p>
      <div className="mx-auto w-64" dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="text-xs text-gray-500 mt-4 break-all">{url}</p>
      <p className="no-imprimir text-sm text-gray-500 mt-4">Imprímelo con Ctrl + P y ponlo en las mesas.</p>
    </div>
  );
}
