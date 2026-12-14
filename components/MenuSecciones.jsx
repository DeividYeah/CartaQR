"use client"; // necesita saber por dónde va el scroll, eso solo se sabe en el navegador

import { useEffect, useState } from "react";

// Menú pegajoso de secciones que marca en cuál está el cliente
export default function MenuSecciones({ slug, secciones }) {
  const [activa, setActiva] = useState(null);

  useEffect(() => {
    // Avisa cuando una sección pasa por la parte de arriba de la pantalla
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) setActiva(e.target.id);
      },
      { rootMargin: "-70px 0px -70% 0px" },
    );
    for (const s of secciones) {
      const el = document.getElementById(s.id);
      if (el) observador.observe(el);
    }
    // La última sección nunca llega arriba: si estás al final de la página, márcala a ella
    function alFinal() {
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        setActiva(secciones[secciones.length - 1]?.id);
      }
    }
    window.addEventListener("scroll", alFinal);

    // Limpieza al salir de la página
    return () => {
      observador.disconnect();
      window.removeEventListener("scroll", alFinal);
    };
  }, [secciones]);

  // Con muchas secciones el menú no cabe: lleva a la vista el botón de la sección activa
  useEffect(() => {
    if (!activa) return;
    const boton = document.querySelector(`nav a[href$="#${activa}"]`);
    boton?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [activa]);

  return (
    <nav className="sticky top-0 z-10 bg-crema/95 backdrop-blur border-b border-linea">
      <ul className="w-fit max-w-full mx-auto flex gap-2 overflow-x-auto px-4 py-2">
        {secciones.map((s) => (
          <li key={s.id} className="shrink-0">
            <a
              href={`/bar/${slug}#${s.id}`}
              className={`block font-titulo text-base px-4 py-2 rounded-full shadow-sm ${
                activa === s.id ? "bg-tinta text-crema" : "bg-tarjeta"
              }`}
            >
              {s.nombre}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
