"use client"; // abre y cierra una ventana con el QR: necesita estado en el navegador

import { useState } from "react";

// Botón junto al del modo oscuro: enseña el QR de la carta para que otro lo escanee desde tu móvil.
// El SVG del QR viene ya hecho del servidor (layout del bar)
export default function BotonQR({ svg }) {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <button
        onClick={() => setAbierto(true)}
        aria-label="Enseñar el QR de la carta"
        className="no-imprimir inline-flex items-center justify-center rounded-full border border-linea bg-tarjeta w-10 sm:w-auto sm:px-3 h-10 text-sm shadow-sm"
      >
        <span className="font-semibold text-xs sm:text-sm">QR</span>
      </button>

      {abierto && (
        <div
          onClick={() => setAbierto(false)}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-6"
        >
          <div onClick={(e) => e.stopPropagation()} className="bg-white text-black rounded-2xl p-6 w-full max-w-xs text-center">
            <p className="font-titulo text-xl mb-1">Comparte la carta</p>
            <p className="text-sm text-gray-600 mb-4">Que la escaneen desde su móvil</p>
            {/* El QR siempre negro sobre blanco, también en modo oscuro, para que se pueda leer */}
            <div className="mx-auto w-56" dangerouslySetInnerHTML={{ __html: svg }} />
            <button onClick={() => setAbierto(false)} className="mt-5 w-full h-11 rounded-lg bg-black text-white">
              Cerrar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
