import { Josefin_Sans } from "next/font/google";
import "./globals.css";

// Letra de los títulos: geométrica y fina, parecida a la del logo
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin" });

export const metadata = {
  title: "Carta QR",
  description: "La carta de tu bar en un QR, siempre actualizada",
};

// Layout raíz: solo el html y el body. Cada zona pone su propia cabecera
export default function RootLayout({ children }) {
  return (
    <html lang="es" className={josefin.variable}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
