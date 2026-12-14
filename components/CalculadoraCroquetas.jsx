"use client"; // tiene estado (sabor y unidades), por eso es de cliente

import { useState } from "react";
import { MINIMO_CROQUETAS, FORMATOS_CROQUETAS, precioCroquetas, nombreFormato, euros } from "@/lib/carta";

// Calcula cuánto cuestan las croquetas que quieres pedir
export default function CalculadoraCroquetas({ croquetas }) {
  const [id, setId] = useState(croquetas[0]?.id);
  const [unidades, setUnidades] = useState(MINIMO_CROQUETAS);

  const croqueta = croquetas.find((c) => c.id === id);
  if (!croqueta) return null; // todas agotadas

  const total = precioCroquetas(croqueta.precio, unidades);

  return (
    <div className="mt-3 rounded-xl border-2 border-dashed border-linea p-4 text-sm">
      <p className="font-semibold mb-2">¿Otra cantidad? Calcúlala aquí</p>
      <div className="flex gap-2 mb-2">
        <select
          value={id}
          onChange={(e) => setId(Number(e.target.value))}
          className="flex-1 border rounded-lg px-3 h-11 bg-tarjeta"
        >
          {croquetas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
        <button
          onClick={() => setUnidades(Math.max(MINIMO_CROQUETAS, unidades - 1))}
          className="border rounded-lg w-11 h-11 bg-tarjeta text-lg"
          aria-label="Una menos"
        >
          −
        </button>
        <span className="w-8 text-center self-center font-semibold">{unidades}</span>
        <button onClick={() => setUnidades(unidades + 1)} className="border rounded-lg w-11 h-11 bg-tarjeta text-lg" aria-label="Una más">
          +
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {FORMATOS_CROQUETAS.map((f) => (
          <button
            key={f.nombre}
            onClick={() => setUnidades(f.unidades)}
            className={`border rounded-lg h-11 ${unidades === f.unidades ? "bg-tinta text-crema" : "bg-tarjeta"}`}
          >
            {f.nombre}
          </button>
        ))}
      </div>
      <p className="text-base">
        {nombreFormato(unidades)} de {croqueta.nombre.toLowerCase()}: <b>{euros(total)}</b>
      </p>
    </div>
  );
}
