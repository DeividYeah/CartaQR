"use client"; // tiene estado (sabor y unidades), por eso es de cliente

import { useState } from "react";
import { precioCroquetas, euros } from "@/lib/carta";
import { t, traducir } from "@/lib/idiomas";

// Calcula cuánto cuestan las croquetas que quieres: formatos de la carta o sueltas a partir de la tapa
export default function CalculadoraCroquetas({ croquetas, formatos, precioSuelta, idioma }) {
  const minimo = Math.min(...formatos.map((f) => f.unidades));
  const [id, setId] = useState(croquetas[0]?.id);
  const [unidades, setUnidades] = useState(minimo);

  const croqueta = croquetas.find((c) => c.id === id) ?? croquetas[0];
  const total = precioCroquetas(unidades, formatos, precioSuelta);

  // "Tapa", "Media ración"... o "4 croquetas" si no es un formato de la carta (traducido)
  const formato = formatos.find((f) => f.unidades === unidades);
  const cantidad = formato ? traducir(idioma, formato.nombre) : `${unidades} ${t(idioma, "croquetas")}`;
  const sabor = traducir(idioma, croqueta.nombre);

  return (
    <div className="mt-4 rounded-xl border-2 border-dashed border-linea p-4 text-sm">
      <p className="font-semibold mb-1">{t(idioma, "calcTitulo")}</p>
      <p className="text-suave mb-3">{t(idioma, "calcSueltas", { precio: euros(precioSuelta) })}</p>
      <div className="flex gap-2 mb-2">
        <select
          value={croqueta.id}
          onChange={(e) => setId(Number(e.target.value))}
          className="flex-1 border border-linea rounded-lg px-3 h-11 bg-tarjeta"
          aria-label={t(idioma, "sabor")}
        >
          {croquetas.map((c) => (
            <option key={c.id} value={c.id}>
              {traducir(idioma, c.nombre)}
            </option>
          ))}
        </select>
        <button
          onClick={() => setUnidades(Math.max(minimo, unidades - 1))}
          className="border border-linea rounded-lg w-11 h-11 bg-tarjeta text-lg"
          aria-label={t(idioma, "unaMenos")}
        >
          −
        </button>
        <span className="w-8 text-center self-center font-semibold">{unidades}</span>
        <button
          onClick={() => setUnidades(unidades + 1)}
          className="border border-linea rounded-lg w-11 h-11 bg-tarjeta text-lg"
          aria-label={t(idioma, "unaMas")}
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
            {traducir(idioma, f.nombre)}
          </button>
        ))}
      </div>
      <p className="text-base">
        {/* En español "Tapa de jamón"; en los demás idiomas "Tapa · Ham" para no liar la gramática */}
        {idioma === "es" ? `${cantidad} de ${sabor.toLowerCase()}` : `${cantidad} · ${sabor}`}: <b>{euros(total)}</b>
      </p>
    </div>
  );
}
