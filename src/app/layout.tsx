import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#80101d",
};

export const metadata: Metadata = {
  title: "Santa Secreto 2026 | Gran Sorteo Navideño",
  description: "Descubre a quién te tocó consentir en nuestro Santa Secreto familiar.",
  openGraph: {
    title: "Santa Secreto 2026 | Gran Sorteo Navideño",
    description: "Descubre a quién te tocó consentir en nuestro Santa Secreto familiar.",
    url: "https://babyshower-ochre.vercel.app",
    siteName: "Santa Secreto 2026",
    locale: "es_CO",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&family=Great+Vibes&family=Montserrat:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,400;1,700&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="bg-[#121c17] text-white min-h-screen antialiased selection:bg-[#c92a3b] selection:text-white">
        {children}
      </body>
    </html>
  );
}
