import type { Metadata } from "next";
import "./globals.css";

// Carregadas via <link> (pedido feito no browser do visitante) em vez de next/font/google,
// que faz fetch no servidor durante o build — evita depender de acesso à rede nesse momento.
const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap";

export const metadata: Metadata = {
  title: "AQUANAUTIX Command Center",
  description: "Painel de controlo pessoal do ecossistema AQUANAUTIX",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-PT" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONTS_HREF} />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
