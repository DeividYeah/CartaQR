"use client"; // cambia una clase en <html> y guarda la elección: solo se puede en el navegador

import { useEffect, useState } from "react";

// Botón para pasar de modo claro a oscuro. La elección se guarda en el móvil del cliente
export default function BotonTema() {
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
      aria-label={oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      className="no-imprimir inline-flex items-center gap-2 rounded-full border border-linea bg-tarjeta px-3 h-10 text-sm shadow-sm"
    >
      <span aria-hidden="true">{oscuro ? "☀" : "☾"}</span>
      {oscuro ? "Claro" : "Oscuro"}
    </button>
  );
}
