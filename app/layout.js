import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Carta QR",
  description: "La carta de tu bar en un QR, siempre actualizada",
};

// Layout raíz: cabecera y pie de todas las páginas
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen flex flex-col">
        <header className="bg-tinta text-crema">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <Link href="/" className="font-bold tracking-wide">
              ▣ Carta QR
            </Link>
          </div>
        </header>

        <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">{children}</main>

        <footer className="text-center text-sm text-gray-500 py-6">
          Carta QR · Misión 6 Programación Web I
        </footer>
      </body>
    </html>
  );
}
