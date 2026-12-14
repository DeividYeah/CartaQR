"use client"; // formulario, botones y estado: tiene que ser de cliente

import { useState } from "react";
import { CATEGORIAS, euros } from "@/lib/carta";

export default function PanelBar({ slug, platosIniciales }) {
  const [platos, setPlatos] = useState(platosIniciales);
  const [clave, setClave] = useState("");
  const [nuevo, setNuevo] = useState({ nombre: "", categoria: CATEGORIAS[0], precio: "" });
  const [mensaje, setMensaje] = useState(null);

  // Todas las peticiones a mi API llevan la clave del bar en una cabecera
  async function llamarApi(url, metodo, cuerpo) {
    setMensaje(null);
    const res = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json", "x-clave": clave },
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    });
    if (!res.ok) {
      const datos = await res.json();
      setMensaje(datos.error); // 400, 401 o 404: la API explica el motivo
      return null;
    }
    return res.status === 204 ? true : res.json();
  }

  async function anadir(e) {
    e.preventDefault();
    const plato = await llamarApi(`/api/bares/${slug}/platos`, "POST", nuevo);
    if (plato) {
      setPlatos([...platos, plato]);
      setNuevo({ ...nuevo, nombre: "", precio: "" });
      setMensaje(`Añadido: ${plato.nombre}`);
    }
  }

  async function cambiarAgotado(plato) {
    const editado = await llamarApi(`/api/bares/${slug}/platos/${plato.id}`, "PATCH", { agotado: !plato.agotado });
    if (editado) setPlatos(platos.map((p) => (p.id === editado.id ? editado : p)));
  }

  async function borrar(plato) {
    const ok = await llamarApi(`/api/bares/${slug}/platos/${plato.id}`, "DELETE");
    if (ok) setPlatos(platos.filter((p) => p.id !== plato.id));
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col gap-6">
      <label className="bg-tarjeta rounded-xl shadow-sm p-4 flex flex-col gap-2">
        <span className="font-semibold">Clave del bar</span>
        <input
          type="password"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
          className="border rounded-lg px-3 py-2"
          placeholder="Sin la clave no se puede cambiar nada"
        />
      </label>

      {mensaje && <p className="bg-tarjeta rounded-lg px-4 py-2 shadow-sm">{mensaje}</p>}

      <form onSubmit={anadir} className="bg-tarjeta rounded-xl shadow-sm p-4 flex flex-col sm:flex-row gap-2">
        <input
          value={nuevo.nombre}
          onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
          placeholder="Plato nuevo"
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <select
          value={nuevo.categoria}
          onChange={(e) => setNuevo({ ...nuevo, categoria: e.target.value })}
          className="border rounded-lg px-3 py-2"
        >
          {CATEGORIAS.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input
          value={nuevo.precio}
          onChange={(e) => setNuevo({ ...nuevo, precio: e.target.value })}
          placeholder="Precio (croqueta: por ud.)"
          inputMode="decimal"
          className="border rounded-lg px-3 py-2 sm:w-48"
        />
        <button className="bg-tinta text-crema rounded-lg px-4 py-2">Añadir</button>
      </form>

      <ul className="bg-tarjeta rounded-xl shadow-sm divide-y divide-linea">
        {platos.map((plato) => (
          <li key={plato.id} className="flex items-center gap-3 p-3">
            <span className={`flex-1 ${plato.agotado ? "line-through text-apagado" : ""}`}>
              {plato.categoria}: {plato.nombre} · {euros(plato.precio)}
            </span>
            <button onClick={() => cambiarAgotado(plato)} className="text-sm border rounded-lg px-3 py-1">
              {plato.agotado ? "Hay otra vez" : "Agotado"}
            </button>
            <button onClick={() => borrar(plato)} className="text-sm text-cereza px-2">
              Quitar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
