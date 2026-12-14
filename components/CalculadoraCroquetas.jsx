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
    <div className="mt-4 rounded-lg bg-crema p-4 text-sm">
      <p className="font-semibold mb-2">¿Cuántas quieres?</p>
      <div className="flex flex-wrap gap-2 mb-3">
        <select value={id} onChange={(e) => setId(Number(e.target.value))} className="border rounded-lg px-2 py-1 bg-white">
          {croquetas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
        <button
          onClick={() => setUnidades(Math.max(MINIMO_CROQUETAS, unidades - 1))}
          className="border rounded-lg w-8 bg-white"
          aria-label="Una menos"
        >
          −
        </button>
        <span className="w-8 text-center self-center font-semibold">{unidades}</span>
        <button onClick={() => setUnidades(unidades + 1)} className="border rounded-lg w-8 bg-white" aria-label="Una más">
          +
        </button>
        {FORMATOS_CROQUETAS.map((f) => (
          <button key={f.nombre} onClick={() => setUnidades(f.unidades)} className="border rounded-lg px-2 bg-white">
            {f.nombre}
          </button>
        ))}
      </div>
      <p>
        {nombreFormato(unidades)} de {croqueta.nombre.toLowerCase()}: <b>{euros(total)}</b>
      </p>
    </div>
  );
}
