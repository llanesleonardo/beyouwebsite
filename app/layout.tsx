import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "900"],
  variable: "--font-outfit",
});

const siteUrl = "https://brave-water-0fae29710.4.azurestaticapps.net";
const previewImage = {
  url: "/og-image.jpg",
  width: 790,
  height: 646,
  alt: "Be You Agency. Creamos para reflejar quién eres",
  type: "image/jpeg",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Be You Agency",
  description: "Creamos para reflejar quién eres",
  applicationName: "Be You Agency",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: siteUrl,
    siteName: "Be You Agency",
    title: "Be You Agency",
    description: "Creamos para reflejar quién eres",
    images: [previewImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Be You Agency",
    description: "Creamos para reflejar quién eres",
    images: [previewImage.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${outfit.variable} h-full antialiased`}>
      <body className="h-full overflow-hidden bg-navy font-sans text-white">{children}</body>
    </html>
  );
}
