import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PhotoSet — Réglages photo optimaux en 10 secondes",
  description: "Obtenez les meilleurs réglages pour votre appareil photo en moins de 10 secondes. Portrait, paysage, street, macro, astro et plus encore.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "PhotoSet",
  },
  openGraph: {
    title: "PhotoSet",
    description: "Réglages photo optimaux en 10 secondes",
    type: "website",
  },
  keywords: ["photography", "camera settings", "photo", "réglages", "appareil photo", "canon", "sony", "nikon", "fujifilm"],
};

export const viewport: Viewport = {
  themeColor: "#d4a853",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className={`${inter.variable} font-sans antialiased bg-zinc-950 text-zinc-100`}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
