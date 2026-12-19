import { headers } from "next/headers";
import QRCode from "qrcode";

// Dirección de la carta según dónde esté publicada la web (localhost, Vercel...) y su QR en SVG.
// Se usa en el servidor: al móvil solo le llega el dibujo
export async function qrDeLaCarta(slug) {
  const host = (await headers()).get("host");
  const protocolo = host.startsWith("localhost") ? "http" : "https";
  const url = `${protocolo}://${host}/bar/${slug}`;
  const svg = await QRCode.toString(url, { type: "svg", margin: 1 });
  return { url, svg };
}
