import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "@/lib/site-url";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  display: "swap",
});

const shareTitle = "Huella | El barrio de tu mascota";
const description = "Conocé mascotas de tu zona, organizá paseos y participá en adopciones y hogares de tránsito.";
const shareImage = "/images/community-dog.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: shareTitle,
    template: "%s | Huella",
  },
  description,
  keywords: ["Huella", "mascotas", "hogares de tránsito", "adopción", "servicios", "comunidad"],
  authors: [{ name: "Huella" }],
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Huella",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=huella-1", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icons/favicon-32.png?v=huella-1", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=huella-1",
    apple: [{ url: "/icons/apple-touch-icon.png?v=huella-1", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: shareTitle,
    description,
    url: "/",
    siteName: "Huella",
    locale: "es_AR",
    type: "website",
    images: [{ url: shareImage, width: 1200, height: 900, type: "image/jpeg", alt: "Un gato y un perro descansan juntos en el pasto" }],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description,
    images: [shareImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#4b244a",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${plusJakartaSans.variable} bg-background font-sans text-foreground antialiased`}
      >
        <ErrorBoundary>
          <Providers>
            {children}
          </Providers>
        </ErrorBoundary>
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
