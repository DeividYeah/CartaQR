import { headers } from "next/headers";
import QRCode from "qrcode";
import { getBar } from "@/lib/db";

// Genera el QR en el servidor: al móvil solo le llega el dibujo (SVG)
export default async function PaginaQR({ params }) {
  const { slug } = await params;
  const bar = await getBar(slug);

  // La dirección de la carta depende de dónde esté publicada la web (localhost, Vercel...)
  const cabeceras = await headers();
  const host = cabeceras.get("host");
  const protocolo = host.startsWith("localhost") ? "http" : "https";
  const urlCarta = `${protocolo}://${host}/bar/${slug}`;

  const svg = await QRCode.toString(urlCarta, { type: "svg", margin: 1 });

  return (
    <div className="max-w-sm mx-auto bg-white text-black rounded-xl shadow-sm p-6 text-center">
      <p className="font-bold text-xl mb-1">{bar.nombre}</p>
      <p className="text-gray-600 mb-4">Escanea para ver la carta</p>
      <div className="mx-auto w-64" dangerouslySetInnerHTML={{ __html: svg }} />
      <p className="text-xs text-gray-500 mt-4 break-all">{urlCarta}</p>
      <p className="no-imprimir text-sm text-gray-500 mt-4">Imprímelo con Ctrl + P y ponlo en las mesas.</p>
    </div>
  );
}
