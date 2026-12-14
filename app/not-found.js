import Link from "next/link";

// Se ve cuando una URL no existe o cuando se llama a notFound()
export default function NoEncontrado() {
  return (
    <div className="max-w-xl mx-auto mt-12 bg-white rounded-xl p-6 shadow-sm">
      <h1 className="text-2xl font-bold mb-2">Aquí no hay nada</h1>
      <p className="mb-4 text-gray-600">Ese bar o esa página no existe. Puede que el QR esté mal impreso.</p>
      <Link href="/" className="text-cereza underline">
        Volver al inicio
      </Link>
    </div>
  );
}
