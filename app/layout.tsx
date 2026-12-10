import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "900"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Be You Agency",
  description: "Be You Agency. Creamos para reflejar quién eres.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${outfit.variable} h-full antialiased`}>
      <body className="h-full overflow-hidden bg-navy font-sans text-white">{children}</body>
    </html>
  );
}
