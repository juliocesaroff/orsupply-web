
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.orsupply.com.mx"),

  title: {
    default: "ORSUPPLY | Soluciones para la industria petrolera",
    template: "%s | ORSUPPLY",
  },

  description:
    "ORSUPPLY ofrece soluciones industriales, suministro, instrumentación y mantenimiento de válvulas de control para la industria petrolera y energética en México.",

  alternates: {
    canonical: "./",
  },

  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://www.orsupply.com.mx",
    siteName: "ORSUPPLY",
    title: "ORSUPPLY | Soluciones para la industria petrolera",
    description:
      "Comercialización, suministro y servicios especializados para válvulas de control, instrumentación y equipos de la industria energética.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
