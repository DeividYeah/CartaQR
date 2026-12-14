"use client"; // error.js tiene que ser de cliente porque tiene un botón

export default function ErrorBar({ error, retry }) {
  return (
    <div className="bg-red-50 text-red-800 rounded-xl p-6">
      <h1 className="text-xl font-bold mb-2">No se pudo cargar la carta</h1>
      <p className="mb-4">{error?.message}</p>
      <button onClick={() => retry()} className="bg-red-700 text-white rounded-lg px-4 py-2">
        Reintentar
      </button>
    </div>
  );
}
