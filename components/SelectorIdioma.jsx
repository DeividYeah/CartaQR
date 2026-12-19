"use client"; // guarda el idioma en una cookie y recarga la carta: necesita el navegador

import { useRouter } from "next/navigation";
import { IDIOMAS, NOMBRES_IDIOMA, t } from "@/lib/idiomas";

// Selector de idioma. El servidor lee la cookie y vuelve a pintar la carta traducida
export default function SelectorIdioma({ idioma }) {
  const router = useRouter();

  function cambiar(e) {
    document.cookie = `idioma=${e.target.value}; path=/; max-age=31536000`;
    router.refresh();
  }

  return (
    <select
      value={idioma}
      onChange={cambiar}
      aria-label={t(idioma, "idioma")}
      className="no-imprimir rounded-full border border-linea bg-tarjeta h-10 px-3 text-sm font-semibold shadow-sm"
    >
      {IDIOMAS.map((codigo) => (
        <option key={codigo} value={codigo} title={NOMBRES_IDIOMA[codigo]}>
          {codigo.toUpperCase()}
        </option>
      ))}
    </select>
  );
}
