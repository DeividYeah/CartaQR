"use client"; // cambia una clase en <html> y guarda la elección: solo se puede en el navegador

import { useEffect, useState } from "react";
import { t } from "@/lib/idiomas";

// Botón para pasar de modo claro a oscuro. La elección se guarda en el móvil del cliente
export default function BotonTema({ idioma = "es" }) {
  const [oscuro, setOscuro] = useState(false);

  // Al cargar, mira cómo dejó la página el script del layout (preferencia guardada o del sistema)
  useEffect(() => {
    setOscuro(document.documentElement.classList.contains("dark"));
  }, []);

  function cambiar() {
    const nuevo = !oscuro;
    document.documentElement.classList.toggle("dark", nuevo);
    try {
      localStorage.setItem("tema", nuevo ? "oscuro" : "claro");
    } catch {
      // modo incógnito sin localStorage: el cambio funciona igual, solo no se recuerda
    }
    setOscuro(nuevo);
  }

  return (
    <button
      onClick={cambiar}
      aria-label={t(idioma, oscuro ? "aModoClaro" : "aModoOscuro")}
      className="no-imprimir inline-flex items-center justify-center gap-2 rounded-full border border-linea bg-tarjeta w-10 sm:w-auto sm:px-3 h-10 text-sm shadow-sm"
    >
      <span aria-hidden="true">{oscuro ? "☀" : "☾"}</span>
      <span className="hidden sm:inline">{t(idioma, oscuro ? "claro" : "oscuro")}</span>
    </button>
  );
}
