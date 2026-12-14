import { Josefin_Sans } from "next/font/google";
import "./globals.css";

// Letra de los títulos: geométrica y fina, parecida a la del logo
const josefin = Josefin_Sans({ subsets: ["latin"], variable: "--font-josefin" });

export const metadata = {
  title: "Carta QR",
  description: "La carta de tu bar en un QR, siempre actualizada",
};

// Se ejecuta antes de pintar la página para que no haga un "flash" blanco en modo oscuro.
// Usa lo que eligió el cliente la última vez o, si nunca eligió, lo que tenga puesto su móvil
const scriptTema = `try{var t=localStorage.getItem("tema");if(t==="oscuro"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

// Layout raíz: solo el html y el body. Cada zona pone su propia cabecera
export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: el script de arriba puede añadir la clase "dark" antes de que llegue React
    <html lang="es" className={josefin.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
      </head>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
