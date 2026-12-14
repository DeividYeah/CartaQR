"use client"; // tiene estado (sabor y unidades), por eso es de cliente

import { useState } from "react";
import { precioCroquetas, nombreFormato, euros } from "@/lib/carta";

// Calcula cuánto cuestan las croquetas que quieres: formatos de la carta o sueltas a partir de la tapa
export default function CalculadoraCroquetas({ croquetas, formatos, precioSuelta }) {
  const minimo = Math.min(...formatos.map((f) => f.unidades));
  const [id, setId] = useState(croquetas[0]?.id);
  const [unidades, setUnidades] = useState(minimo);

  const croqueta = croquetas.find((c) => c.id === id) ?? croquetas[0];
  const total = precioCroquetas(unidades, formatos, precioSuelta);

  return (
    <div className="mt-4 rounded-xl border-2 border-dashed border-linea p-4 text-sm">
      <p className="font-semibold mb-1">¿Otra cantidad? Calcúlala aquí</p>
      <p className="text-suave mb-3">A partir de la tapa también van sueltas, a {euros(precioSuelta)} cada una.</p>
      <div className="flex gap-2 mb-2">
        <select
          value={croqueta.id}
          onChange={(e) => setId(Number(e.target.value))}
          className="flex-1 border border-linea rounded-lg px-3 h-11 bg-tarjeta"
          aria-label="Sabor"
        >
          {croquetas.map((c) => (
            <option key={c.id} value={c.id}>
              {c.nombre}
            </option>
          ))}
        </select>
        <button
          onClick={() => setUnidades(Math.max(minimo, unidades - 1))}
          className="border border-linea rounded-lg w-11 h-11 bg-tarjeta text-lg"
          aria-label="Una menos"
        >
          −
        </button>
        <span className="w-8 text-center self-center font-semibold">{unidades}</span>
        <button
          onClick={() => setUnidades(unidades + 1)}
          className="border border-linea rounded-lg w-11 h-11 bg-tarjeta text-lg"
          aria-label="Una más"
        >
          +
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 mb-3">
        {formatos.map((f) => (
          <button
            key={f.nombre}
            onClick={() => setUnidades(f.unidades)}
            className={`border border-linea rounded-lg h-11 ${unidades === f.unidades ? "bg-tinta text-crema" : "bg-tarjeta"}`}
          >
            {f.nombre}
          </button>
        ))}
      </div>
      <p className="text-base">
        {nombreFormato(unidades, formatos)} de {croqueta.nombre.toLowerCase()}: <b>{euros(total)}</b>
      </p>
    </div>
  );
}
