import { cookies, headers } from "next/headers";
import { elegirIdioma } from "@/lib/idiomas";

// Idioma de la petición (solo en el servidor): cookie "idioma" o, si no hay, el idioma del móvil
export async function idiomaActual() {
  const cookie = (await cookies()).get("idioma")?.value;
  const acceptLanguage = (await headers()).get("accept-language") ?? "";
  return elegirIdioma(cookie, acceptLanguage);
}
